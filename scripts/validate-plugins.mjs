#!/usr/bin/env node

import { readFileSync, existsSync, readdirSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import Ajv from "ajv";
import addFormats from "ajv-formats";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");

function loadJSON(path) {
  return JSON.parse(readFileSync(path, "utf-8"));
}

const marketplaceSchema = loadJSON(
  resolve(root, "schemas/marketplace.schema.json")
);
const pluginSchema = loadJSON(resolve(root, "schemas/plugin.schema.json"));

const ajv = new Ajv({ allErrors: true });
addFormats(ajv);

const validateMarketplace = ajv.compile(marketplaceSchema);
const validatePlugin = ajv.compile(pluginSchema);

let errors = 0;

function fail(message) {
  console.error(`ERROR: ${message}`);
  errors++;
}

// 1. Validate marketplace.json
const marketplacePath = resolve(root, ".cursor-plugin/marketplace.json");

if (!existsSync(marketplacePath)) {
  fail(".cursor-plugin/marketplace.json not found");
  process.exit(1);
}

const marketplace = loadJSON(marketplacePath);

if (!validateMarketplace(marketplace)) {
  fail("marketplace.json schema validation failed:");
  for (const err of validateMarketplace.errors) {
    console.error(`  ${err.instancePath || "/"}: ${err.message}`);
  }
}

// 2. Validate each plugin
for (const entry of marketplace.plugins ?? []) {
  const pluginDir = resolve(root, entry.source);
  const pluginJsonPath = resolve(pluginDir, ".cursor-plugin/plugin.json");

  // Check source directory exists
  if (!existsSync(pluginDir)) {
    fail(
      `Plugin "${entry.name}": source directory "${entry.source}" does not exist`
    );
    continue;
  }

  // Check plugin.json exists
  if (!existsSync(pluginJsonPath)) {
    fail(
      `Plugin "${entry.name}": missing .cursor-plugin/plugin.json in "${entry.source}"`
    );
    continue;
  }

  const pluginJson = loadJSON(pluginJsonPath);

  if (!validatePlugin(pluginJson)) {
    fail(
      `Plugin "${entry.name}": plugin.json schema validation failed (${entry.source}/.cursor-plugin/plugin.json):`
    );
    for (const err of validatePlugin.errors) {
      const detail =
        err.keyword === "additionalProperties"
          ? `${err.message}: "${err.params.additionalProperty}"`
          : err.message;
      console.error(`  ${err.instancePath || "/"}: ${detail}`);
    }
  }

  // Check that marketplace name matches plugin name
  if (pluginJson.name && pluginJson.name !== entry.name) {
    fail(
      `Plugin "${entry.name}": marketplace name does not match plugin.json name "${pluginJson.name}"`
    );
  }
}

const claudeMarketplacePath = resolve(root, ".claude-plugin/marketplace.json");
const claudeMarketplace = existsSync(claudeMarketplacePath)
  ? loadJSON(claudeMarketplacePath)
  : { plugins: [] };

for (const entry of claudeMarketplace.plugins ?? []) {
  const pluginDir = resolve(root, entry.source);
  const pluginJsonPath = resolve(pluginDir, ".claude-plugin/plugin.json");

  if (!existsSync(pluginJsonPath)) {
    fail(
      `Plugin "${entry.name}": missing .claude-plugin/plugin.json in "${entry.source}"`
    );
    continue;
  }

  const pluginJson = loadJSON(pluginJsonPath);
  if (pluginJson.name && pluginJson.name !== entry.name) {
    fail(
      `Plugin "${entry.name}": Claude marketplace name does not match .claude-plugin/plugin.json name "${pluginJson.name}"`
    );
  }
}

const manifestPaths = [
  ".cursor-plugin/plugin.json",
  ".claude-plugin/plugin.json",
  "plugin.json",
];
const sources = new Map();
for (const entry of [
  ...(marketplace.plugins ?? []),
  ...(claudeMarketplace.plugins ?? []),
]) {
  sources.set(resolve(root, entry.source), entry.name);
}

for (const [pluginDir, name] of sources) {
  const versions = manifestPaths
    .map((path) => resolve(pluginDir, path))
    .filter((path) => existsSync(path))
    .map((path) => ({ path, version: loadJSON(path).version }))
    .filter(({ version }) => version !== undefined);

  if (new Set(versions.map(({ version }) => version)).size > 1) {
    fail(`Plugin "${name}": manifest versions differ:`);
    for (const { path, version } of versions) {
      console.error(`  ${path.slice(root.length + 1)}: ${version}`);
    }
  }
}

// 3. Validate the generated WorkBuddy trees
const pstackManifest = resolve(root, "pstack/plugin.json");
const pstackVersion = existsSync(pstackManifest) ? loadJSON(pstackManifest).version : undefined;
for (const tree of ["workbuddy-ai", "workbuddy-cn"]) {
  const treeDir = resolve(root, "harness/pstack", tree);
  const manifestPath = resolve(treeDir, ".codebuddy-plugin/plugin.json");
  if (!existsSync(manifestPath)) {
    fail(`${tree}: missing .codebuddy-plugin/plugin.json`);
    continue;
  }
  const manifest = loadJSON(manifestPath);
  if (manifest.name !== "pstack") fail(`${tree}: plugin.json name is "${manifest.name}", expected "pstack"`);
  if (manifest.version !== pstackVersion) {
    fail(`${tree}: plugin.json version ${manifest.version} does not match pstack/plugin.json version ${pstackVersion}`);
  }
  if (!Array.isArray(manifest.skills) || manifest.skills.length === 0) {
    fail(`${tree}: plugin.json skills must be a non-empty array`);
    continue;
  }
  const listed = new Set();
  for (const entry of manifest.skills) {
    const skillDir = resolve(treeDir, entry);
    const skillFile = resolve(skillDir, "SKILL.md");
    if (!existsSync(skillFile)) {
      fail(`${tree}: plugin.json lists ${entry}, which has no SKILL.md`);
      continue;
    }
    const folder = entry.replace(/^\.\/skills\//, "");
    listed.add(folder);
    const frontmatter = readFileSync(skillFile, "utf-8").match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
    const name = frontmatter.match(/^name:(.*)$/m)?.[1].trim().replace(/^(["'])(.*)\1$/, "$2");
    if (name !== folder) fail(`${tree}: ${entry}/SKILL.md has name ${JSON.stringify(name ?? "")}, not ${folder}`);
  }
  const skillsDir = resolve(treeDir, "skills");
  if (existsSync(skillsDir)) {
    for (const folder of readdirSync(skillsDir)) {
      if (existsSync(resolve(skillsDir, folder, "SKILL.md")) && !listed.has(folder)) {
        fail(`${tree}: skills/${folder} exists but is not listed in .codebuddy-plugin/plugin.json`);
      }
    }
  }
  for (const field of ["name", "version", "description", "skills"]) {
    if (manifest[field] === undefined) fail(`${tree}: plugin.json is missing ${field}`);
  }
}

// 3b. Validate the generated Qoder CN tree
{
  const tree = "qoder-cn";
  const treeDir = resolve(root, "harness/pstack", tree);
  const manifestPath = resolve(treeDir, ".qoder-plugin/plugin.json");
  if (!existsSync(manifestPath)) {
    fail(`${tree}: missing .qoder-plugin/plugin.json`);
  } else {
    const manifest = loadJSON(manifestPath);
    if (manifest.name !== "pstack") fail(`${tree}: plugin.json name is "${manifest.name}", expected "pstack"`);
    if (manifest.version !== pstackVersion) {
      fail(`${tree}: plugin.json version ${manifest.version} does not match pstack/plugin.json version ${pstackVersion}`);
    }
    if (manifest.skills !== "./skills/") {
      fail(`${tree}: plugin.json skills is ${JSON.stringify(manifest.skills)}, expected "./skills/"`);
    }
    if (manifest.agents !== "./agents/") {
      fail(`${tree}: plugin.json agents is ${JSON.stringify(manifest.agents)}, expected "./agents/"`);
    }
    for (const field of ["name", "version", "description", "skills", "agents"]) {
      if (manifest[field] === undefined) fail(`${tree}: plugin.json is missing ${field}`);
    }
  }

  const skillsDir = resolve(treeDir, "skills");
  if (!existsSync(skillsDir)) {
    fail(`${tree}: missing skills/ directory`);
  } else {
    let count = 0;
    for (const folder of readdirSync(skillsDir)) {
      const skillFile = resolve(skillsDir, folder, "SKILL.md");
      if (!existsSync(skillFile)) continue;
      count++;
      const frontmatter = readFileSync(skillFile, "utf-8").match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
      const name = frontmatter.match(/^name:(.*)$/m)?.[1].trim().replace(/^(["'])(.*)\1$/, "$2");
      if (name !== folder) fail(`${tree}: skills/${folder}/SKILL.md has name ${JSON.stringify(name ?? "")}, not ${folder}`);
      if (folder === "make-bot-ui") fail(`${tree}: skills/make-bot-ui should have been skipped`);
    }
    if (count === 0) fail(`${tree}: skills/ contains no SKILL.md files`);
  }

  const agentsDir = resolve(treeDir, "agents");
  if (!existsSync(agentsDir)) {
    fail(`${tree}: missing agents/ directory`);
  } else {
    const agentNames = new Set();
    for (const file of readdirSync(agentsDir)) {
      if (!file.endsWith(".md")) continue;
      const base = file.replace(/\.md$/, "");
      agentNames.add(base);
      const frontmatter = readFileSync(resolve(agentsDir, file), "utf-8").match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
      const name = frontmatter.match(/^name:(.*)$/m)?.[1].trim().replace(/^(["'])(.*)\1$/, "$2");
      const description = frontmatter.match(/^description:(.*)$/m)?.[1].trim();
      const model = frontmatter.match(/^model:(.*)$/m)?.[1].trim().replace(/^(["'])(.*)\1$/, "$2");
      if (name !== base) fail(`${tree}: agents/${file} has name ${JSON.stringify(name ?? "")}, not ${base}`);
      if (!description) fail(`${tree}: agents/${file} is missing description`);
      if (!model) fail(`${tree}: agents/${file} is missing model`);
      else if (model !== "inherit" && !/^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(model)) {
        fail(`${tree}: agents/${file} has invalid model ${JSON.stringify(model)}`);
      }
    }
    for (const required of ["poteto-agent", "comment-sicko"]) {
      if (!agentNames.has(required)) fail(`${tree}: agents/${required}.md is missing`);
    }
  }
}

// 4. Report results
if (errors > 0) {
  console.error(`\nValidation failed with ${errors} error(s).`);
  process.exit(1);
} else {
  console.log("All plugins validated successfully.");
  process.exit(0);
}
