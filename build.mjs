#!/usr/bin/env node
/**
 * Makes every map of this site from the source it is a map of: fetches that source at the commit named in examples.json, puts
 * the board and the settings of this repository into it, scans it, reads its history where one is asked for, and writes the
 * site. Nothing of the source itself is kept here, and nothing of it is built or run.
 *
 *   node build.mjs                 all of them, into site/
 *   node build.mjs payments        only those named
 *
 * Live Documentation is taken from LIVE_DOCUMENTATION (a folder with a built checkout), or from the folder this one lies in.
 * Sources are fetched into work/, once: a second run goes on from there.
 */
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url)), work = path.join(here, "work"), site = path.join(here, "site");
const examples = JSON.parse(readFileSync(path.join(here, "examples.json"), "utf8")), asked = process.argv.slice(2), unknown = asked.filter(name => !examples.some(example => example.name === name));
if (unknown.length) { console.error(`There is no example called ${unknown.join(", ")}. There are ${examples.map(({ name }) => name).join(", ")}.`); process.exit(2); }
const tool = path.join(process.env.LIVE_DOCUMENTATION ?? path.join(here, ".."), "dist", "cli", "live-documentation.cjs");
if (!existsSync(tool)) { console.error(`There is no built Live Documentation at ${tool}. Build one (npm ci --ignore-scripts && npm run build) and name its folder in LIVE_DOCUMENTATION.`); process.exit(2); }

/** Runs a program, shows what it says, and stops when it fails. */
function run(program, args, may = [0]) {
  console.log(`\n> ${path.basename(program)} ${args.map(arg => path.isAbsolute(arg) ? path.relative(here, arg) || "." : arg).join(" ")}`);
  const { status, error } = spawnSync(program, args, { stdio: "inherit" }); if (error) throw error; if (!may.includes(status)) process.exit(status ?? 1); return status;
}
const live = (...args) => run(process.execPath, ["--max-old-space-size=8192", tool, ...args]);

for (const { name, source, commit, folder = "", paths, history } of examples.filter(({ name }) => !asked.length || asked.includes(name))) {
  const checkout = path.join(work, name), root = path.join(checkout, folder);
  if (!existsSync(path.join(checkout, ".git"))) { mkdirSync(checkout, { recursive: true }); run("git", ["init", "--quiet", checkout]); run("git", ["-C", checkout, "remote", "add", "origin", source]); }
  // The whole past is fetched only where it is told, and no more of a large repository than is mapped.
  if (paths) run("git", ["-C", checkout, "sparse-checkout", "set", "--no-cone", ...paths]);
  run("git", ["-C", checkout, "fetch", "--quiet", ...(history ? [] : ["--depth", "1"]), ...(paths ? ["--filter=blob:none"] : []), "origin", commit]);
  run("git", ["-C", checkout, "checkout", "--quiet", "--force", "--detach", commit]);
  cpSync(path.join(here, name, "settings.json"), path.join(root, ".live-documentation.config.json"));
  if (existsSync(path.join(here, name, "board.md"))) cpSync(path.join(here, name, "board.md"), path.join(root, "board.md"));
  live("scan", "--workspace", root);
  if (history) live("scan", "history", "--workspace", root, "--step", history, "--no-authors");
  live("pack", "--workspace", root, "--output", path.join(site, name), "--scene", "--no-scanner", "--history", history ? "all" : "none");
}

const safe = text => text.replace(/&/gu, "&amp;").replace(/</gu, "&lt;").replace(/"/gu, "&quot;");
writeFileSync(path.join(site, "index.html"), readFileSync(path.join(here, "index.html"), "utf8").replace("<!-- examples -->", () => examples.map(({ name, title, about, source, commit, licence }) => `<li><a href="./${name}/?scene"><strong>${safe(title)}</strong><span>${safe(about)}</span></a><small><a href="${safe(source.replace(/\.git$/u, ""))}/tree/${commit}">Its source</a> ${safe(licence)}</small></li>`).join("\n")));
writeFileSync(path.join(site, ".nojekyll"), "");
console.log(`\nWritten to ${path.relative(process.cwd(), site) || "."}. To look at it: python3 -m http.server 8766 --bind 127.0.0.1 --directory ${path.relative(process.cwd(), site) || "."}`);
