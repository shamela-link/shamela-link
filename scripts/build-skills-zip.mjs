#!/usr/bin/env node
// Build upload-ready ZIP files from skills/<name>/.
//
//   node scripts/build-skills-zip.mjs [--catalog <tools.json>]
//
// Writes dist/<name>.zip for each skill (the skill folder at the ZIP root, as
// Claude's "Upload a skill" expects) and dist/shamela-skills.zip with every
// skill folder. evals/ folders and .DS_Store files are left out: they are for
// testing the skills, not for the model.
//
// Before zipping, each SKILL.md is checked against the portable Agent Skills
// rules: frontmatter with name and description, name equal to the folder
// name, kebab-case, at most 64 characters; description at most 1024
// characters and free of angle brackets.
//
// With --catalog, every `shamela_*` name written in the skills is checked
// against the tool names in that file (a tools/list-shaped JSON: an object
// with a `tools` array, or the array itself), so a renamed or removed tool
// fails the build instead of shipping in a skill.
//
// Needs Node 18+ and the system `zip` command; no npm dependencies.

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const skillsDir = join(root, "skills");
const distDir = join(root, "dist");
const combinedName = "shamela-skills.zip";

function fail(message) {
    console.error(`error: ${message}`);
    process.exit(1);
}

function parseArgs(argv) {
    const args = { catalog: null };
    for (let i = 0; i < argv.length; i++) {
        if (argv[i] === "--catalog") {
            args.catalog = argv[++i];
            if (!args.catalog) fail("--catalog needs a path");
        } else {
            fail(`unknown argument ${argv[i]}`);
        }
    }
    return args;
}

/** Read `key: value` pairs from the frontmatter. Values may be double-quoted. */
function readFrontmatter(file) {
    const text = readFileSync(file, "utf8");
    const match = text.match(/^---\n([\s\S]*?)\n---\n/);
    if (!match) fail(`${relative(root, file)}: no YAML frontmatter`);
    const fields = {};
    for (const line of match[1].split("\n")) {
        if (!line.trim()) continue;
        const m = line.match(/^([a-z-]+):\s*(.*)$/);
        if (!m) fail(`${relative(root, file)}: cannot read frontmatter line: ${line}`);
        let value = m[2].trim();
        if (value.startsWith('"')) {
            if (!value.endsWith('"') || value.length < 2) fail(`${relative(root, file)}: unterminated quoted value for ${m[1]}`);
            value = value.slice(1, -1);
            if (/(^|[^\\])"/.test(value)) fail(`${relative(root, file)}: unescaped double quote inside ${m[1]}`);
        }
        fields[m[1]] = value;
    }
    return fields;
}

function checkSkill(name) {
    const file = join(skillsDir, name, "SKILL.md");
    if (!existsSync(file)) fail(`skills/${name}: no SKILL.md`);
    const fm = readFrontmatter(file);
    const where = `skills/${name}/SKILL.md`;
    const allowed = new Set(["name", "description", "license", "allowed-tools", "metadata", "compatibility"]);
    for (const key of Object.keys(fm)) if (!allowed.has(key)) fail(`${where}: frontmatter key "${key}" is not portable`);
    if (fm.name !== name) fail(`${where}: name "${fm.name}" must equal the folder name`);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name) || name.length > 64) fail(`${where}: name must be kebab-case, at most 64 characters`);
    const description = fm.description ?? "";
    if (!description) fail(`${where}: description is missing`);
    if ([...description].length > 1024) fail(`${where}: description is ${[...description].length} characters (max 1024)`);
    if (/[<>]/.test(description)) fail(`${where}: description must not contain < or >`);
    const lines = readFileSync(file, "utf8").split("\n").length;
    return { name, descriptionLength: [...description].length, lines };
}

function listFiles(dir) {
    const out = [];
    for (const entry of readdirSync(dir)) {
        const full = join(dir, entry);
        if (statSync(full).isDirectory()) out.push(...listFiles(full));
        else out.push(full);
    }
    return out;
}

function checkToolNames(skills, catalogPath) {
    const raw = JSON.parse(readFileSync(resolve(catalogPath), "utf8"));
    const tools = Array.isArray(raw) ? raw : raw.tools;
    if (!Array.isArray(tools)) fail(`${catalogPath}: expected a tools array`);
    const known = new Set(tools.map((t) => t.name));
    const problems = [];
    for (const name of skills) {
        for (const file of listFiles(join(skillsDir, name))) {
            if (!file.endsWith(".md")) continue;
            const text = readFileSync(file, "utf8");
            for (const m of text.matchAll(/\bshamela_[a-z_]+\b/g)) {
                if (!known.has(m[0])) problems.push(`${relative(root, file)}: unknown tool ${m[0]}`);
            }
        }
    }
    if (problems.length) fail(`tool names not in the catalog:\n  ${[...new Set(problems)].join("\n  ")}`);
    console.log(`tool names checked against ${catalogPath} (${known.size} tools)`);
}

function zip(target, folders) {
    rmSync(target, { force: true });
    execFileSync("zip", ["-q", "-r", "-X", target, ...folders, "-x", "*/evals/*", "*.DS_Store"], {
        cwd: skillsDir,
        stdio: "inherit",
    });
}

const args = parseArgs(process.argv.slice(2));
if (!existsSync(skillsDir)) fail("no skills/ folder");
const skills = readdirSync(skillsDir)
    .filter((entry) => statSync(join(skillsDir, entry)).isDirectory())
    .sort();
if (!skills.length) fail("no skills found");

const report = skills.map(checkSkill);
if (args.catalog) checkToolNames(skills, args.catalog);

mkdirSync(distDir, { recursive: true });
for (const { name, descriptionLength, lines } of report) {
    const target = join(distDir, `${name}.zip`);
    zip(target, [name]);
    console.log(`${relative(root, target)}  (SKILL.md ${lines} lines, description ${descriptionLength} chars)`);
}
const combined = join(distDir, combinedName);
zip(combined, skills);
console.log(`${relative(root, combined)}  (${skills.length} skills)`);
