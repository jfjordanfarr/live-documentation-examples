#!/usr/bin/env node
/**
 * Makes every map of this site from the source it is a map of: fetches that source at the commit named in examples.json, puts
 * the board and the settings of this repository into it, scans it, reads its history where one is asked for, and writes one
 * HTML file that holds all of it. Nothing of the source itself is kept here, and nothing of it is built or run. Beside the maps
 * it writes the page that lists them and an empty scanner, for whoever wants a map of a folder of their own.
 *
 *   node build.mjs                 all of them, into site/
 *   node build.mjs requests        only those named
 *   node build.mjs --pack-only     from what lies in work/ already: nothing is fetched, scanned or read again
 *   node build.mjs --index         only the page that lists them, from the maps that lie in site/
 *   node build.mjs --names         what there is to be made, as JSON, each with what it is made of in one word
 *
 * Live Documentation is taken from LIVE_DOCUMENTATION (a folder with a built checkout), or from the folder this one lies in.
 * JOBS says how many days of a history are read at a time, where that is to be fewer than the machine can.
 * Sources are fetched into work/, once: a second run goes on from there.
 */
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url)), work = path.join(here, "work"), site = path.join(here, "site");
const examples = JSON.parse(readFileSync(path.join(here, "examples.json"), "utf8")).flatMap(({ maps, ...group }) => maps.map(map => ({ ...map, group }))), asked = process.argv.slice(2).filter(one => !one.startsWith("--")), unknown = asked.filter(name => !examples.some(example => example.name === name));
if (unknown.length) { console.error(`There is no example called ${unknown.join(", ")}. There are ${examples.map(({ name }) => name).join(", ")}.`); process.exit(2); }
if (process.argv.includes("--names")) {
  // A map is made anew when its entry or a file of its folder is another than before, and not when another map is.
  console.log(JSON.stringify(examples.filter(({ page }) => !page).map(({ group: _group, ...example }) => { const made = createHash("sha256").update(JSON.stringify(example)), folder = path.join(here, example.name); if (existsSync(folder)) for (const file of readdirSync(folder).sort()) made.update(file).update(readFileSync(path.join(folder, file))); return { name: example.name, made: made.digest("hex").slice(0, 16) }; })));
  process.exit(0);
}

/** Runs a program, shows what it says, and stops when it fails. */
function run(program, args, { input, quiet } = {}) {
  if (!quiet) console.log(`\n> ${path.basename(program)} ${args.map(arg => path.isAbsolute(arg) ? path.relative(here, arg) || "." : arg).join(" ")}`);
  const { status, error, stdout } = spawnSync(program, args, { input, maxBuffer: 2 ** 30, stdio: [input === undefined ? "ignore" : "pipe", quiet ? "pipe" : "inherit", "inherit"] }); if (error) throw error; if (status !== 0) process.exit(status ?? 1); return stdout?.toString("utf8") ?? "";
}

/**
 * Several repositories that make one whole, as one: each in a folder of its own, their changes in the order of their dates. Every
 * change stands on the files as they were, so the past can be read as that of any repository.
 */
function joined(git, parts) {
  const changes = parts.flatMap(({ folder, commit }) => git("log", "--first-parent", "--reverse", "--format=%ct%x09%T%x09%s", commit).trim().split("\n").map(line => { const [at, tree, ...words] = line.split("\t"); return { at: Number(at), tree, folder, words: `${folder}: ${words.join(" ")}` }; }));
  // A clock that went wrong puts no change of a repository before the one it follows.
  for (const { folder } of parts) { let latest = 0; for (const change of changes) if (change.folder === folder) change.at = latest = Math.max(latest, change.at); }
  changes.sort((a, b) => a.at - b.at);
  const stream = changes.map(({ at, tree, folder, words }) => `commit refs/heads/joined\ncommitter joined <joined@example.invalid> ${at} +0000\ndata ${Buffer.byteLength(words)}\n${words}\nM 040000 ${tree} ${folder}\n`).join("\n");
  git.with(`reset refs/heads/joined\n\n${stream}\ndone\n`, "fast-import", "--quiet", "--force", "--done"); return "refs/heads/joined";
}

/** Lists of people, often with their e-mail addresses. They are on the map as files, and their text stays where it is published. */
const PEOPLE = ["AUTHORS", "CONTRIBUTORS", "MAINTAINERS"].flatMap(name => [`**/${name}*`, `**/${name.toLowerCase()}*`]);
/** The empty scanner, as every map here knows it. */
const SCANNER = "live-documentation-scanner.html";
const until = process.argv.includes("--scan-only") ? 1 : process.argv.includes("--history-only") ? 2 : 3;
const tool = path.join(process.env.LIVE_DOCUMENTATION ?? path.join(here, ".."), "dist", "cli", "live-documentation.cjs"), live = (...args) => run(process.execPath, ["--max-old-space-size=8192", tool, ...args]);
if (!process.argv.includes("--index")) {
  if (!existsSync(tool)) { console.error(`There is no built Live Documentation at ${tool}. Build one (npm ci --ignore-scripts && npm run build) and name its folder in LIVE_DOCUMENTATION.`); process.exit(2); }
  for (const { name, title, source, commit, parts = [{ source, commit }], folder = "", paths, history } of examples.filter(one => !one.page && (!asked.length || asked.includes(one.name)))) {
    const ready = process.argv.includes("--pack-only"), checkout = path.join(work, name), root = path.join(checkout, folder), git = (...args) => run("git", ["-C", checkout, ...args], { quiet: true }); git.with = (input, ...args) => run("git", ["-C", checkout, ...args], { input, quiet: true });
    if (!ready) {
      if (!existsSync(path.join(checkout, ".git"))) { mkdirSync(checkout, { recursive: true }); run("git", ["init", "--quiet", checkout]); }
      // The files as they were published, whatever the line ends of this machine.
      git("config", "core.autocrlf", "false");
      // The whole past is fetched only where it is told, and no more of a large repository than is mapped.
      if (paths) git("sparse-checkout", "set", "--no-cone", ...paths);
      for (const part of parts) run("git", ["-C", checkout, "fetch", "--quiet", "--no-tags", ...(history ? [] : ["--depth", "1"]), ...(paths ? ["--filter=blob:none"] : []), part.source, part.commit]);
      if (paths) { git("config", "remote.origin.url", source); git("config", "remote.origin.promisor", "true"); git("config", "remote.origin.partialclonefilter", "blob:none"); }
      run("git", ["-C", checkout, "checkout", "--quiet", "--force", "--detach", parts.length > 1 ? joined(git, parts) : commit]);
    }
    const board = existsSync(path.join(here, name, "board.md")); if (board) cpSync(path.join(here, name, "board.md"), path.join(root, "board.md"));
    const own = path.join(here, name, "settings.json"), settings = existsSync(own) ? JSON.parse(readFileSync(own, "utf8")) : board ? { board: "board.md", exclude: ["board.md"] } : {};
    writeFileSync(path.join(root, ".live-documentation.config.json"), JSON.stringify({ ...settings, bundleExclude: [...settings.bundleExclude ?? [], ...PEOPLE] }, null, 2));
    if (!ready) live("scan", "--workspace", root);
    if (until < 2) continue;
    if (history && !ready) live("scan", "history", "--workspace", root, "--step", history, "--no-authors", ...(process.env.JOBS ? ["--jobs", process.env.JOBS] : []));
    if (until < 3) continue;
    mkdirSync(site, { recursive: true });
    live("pack", "--from-stored-form", path.join(root, ".live-documentation", "scan.fpk"), "--workspace", root, "--single-file", path.join(site, `${name}.html`), "--read-only", "--scanner", `./${SCANNER}`, "--scene", "--history", history ? "all" : "none", ...(board || existsSync(path.join(root, "board.md")) ? ["--board", path.join(root, "board.md")] : []));
    console.log(`\n${title}: ${path.relative(process.cwd(), path.join(site, `${name}.html`))}`);
  }
}

// An empty scanner lies beside the maps, once a tool is there to write it.
if (until > 2 && existsSync(tool)) live("pack", "--blank", "-o", path.join(site, SCANNER));

const safe = text => text.replace(/&/gu, "&amp;").replace(/</gu, "&lt;").replace(/"/gu, "&quot;"), made = name => existsSync(path.join(site, `${name}.html`)), there = examples.filter(({ name, page }) => page || made(name)), size = name => `${Math.max(1, Math.round(statSync(path.join(site, `${name}.html`)).size / 1e6))} MB`;
mkdirSync(path.join(site, "pictures"), { recursive: true });
const card = ({ name, title, about, languages, source, commit, page, parts = [{ source, commit }], licence }) => {
  const [shown, inside] = ["picture", "inside"].map(which => { const picture = path.join(here, name, `${which}.webp`), there = existsSync(picture); if (there) cpSync(picture, path.join(site, "pictures", `${name}${which === "inside" ? "-inside" : ""}.webp`)); return there; });
  const from = parts.map(part => `<a href="${safe(part.source.replace(/\.git$/u, ""))}${part.commit ? `/tree/${part.commit}` : ""}">${parts.length > 1 ? safe(part.folder) : "source"}</a>`).join(", ");
  return `<li>\n  <a class="map" href="${page ? safe(page) : `./${name}.html`}">${shown ? `<img src="./pictures/${name}.webp" alt="" loading="lazy" width="640" height="400">` : ""}${inside ? `<img class="inside" src="./pictures/${name}-inside.webp" alt="" loading="lazy" width="640" height="400">` : ""}<strong>${safe(title)}</strong><span>${safe(about)}</span></a>\n  <small>${languages.map(safe).join(", ")}. ${page ? "" : `<a href="./${name}.html" download>Keep the file</a> (${size(name)}). `}Its ${from}: ${safe(licence.replace(/\.$/u, ""))}.</small>\n</li>`;
};
const groups = [...new Set(there.map(({ group }) => group.title))].map(title => `<h2>${safe(title)}</h2>\n<ul>\n${there.filter(({ group }) => group.title === title).map(card).join("\n")}\n</ul>`);
writeFileSync(path.join(site, "index.html"), readFileSync(path.join(here, "index.html"), "utf8").replace("<!-- examples -->", () => groups.join("\n")).replace("<!-- size of the scanner -->", () => made(SCANNER.replace(/\.html$/u, "")) ? ` (${size(SCANNER.replace(/\.html$/u, ""))})` : ""));
// Addresses of an earlier form lead to where their maps are now.
cpSync(path.join(here, "404.html"), path.join(site, "404.html"));
writeFileSync(path.join(site, ".nojekyll"), "");
console.log(`\nWritten to ${path.relative(process.cwd(), site) || "."}: ${there.filter(({ page }) => !page).length} maps, and the page that lists them. Open index.html; no server is needed.`);
