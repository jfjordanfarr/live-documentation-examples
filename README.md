# Maps made with Live Documentation

“Send, button, unavailable.” How does a screen reader decide which words to say and in what order?

[Follow a button through NVDA](https://jfjordanfarr.github.io/live-documentation-examples/nvda.html?s=N4IgbiBcAsA0IGcDGBDAdlEAjAjADgDMBOFAVgGYR4UEBrKUBAFwHsAnATwZCYEsmANgFNMACRYB3AAQopWAK5NWaKbwRS2QlABMZAlvO1VETIQAcoABgC+1+MxRsm3M7yRN5mzBPYCjtoA). Choose **Next** (the right arrow) in the story panel. Step six takes you to `speech.py`, which puts the words in order. Step eight shows where the same information goes for a braille display.

[![Open the NVDA map. Speech and braille have separate buildings.](nvda/picture.webp)](https://jfjordanfarr.github.io/live-documentation-examples/nvda.html)

## Two more stories

- [How does ripgrep find a word in a folder?](https://jfjordanfarr.github.io/live-documentation-examples/ripgrep.html?s=N4IgbiBcAsA0IGcDGBDAdlEAGAJlgHAEY4BshI8KCA1lKAgC4D2ATgJ50gMCWDANgFNMACSYB3AAQoJY1jgncEEgGZMArmhwVEDAQAcoWAL5H4jFCwac93JAzUshkELJZ8tJoA) The second stop, `ignore`, explains which files it skips.
- [Why did thousands of lines disappear from Requests?](https://jfjordanfarr.github.io/live-documentation-examples/requests.html?s=N4IgbiBcAsA0IGcDGBDAdlEA2AnABgCYBWAUwEYB2EeFBAaylAQBcB7AJwE9GRmBLZgBsSmABKsA7gAIBU1AFsSUtlIBGI+CxIAHKNAC++zcxTtmPbXyTMAruxGQQEjoIAmIQ0A) In May 2017 this tool for fetching web pages dropped its copy of `urllib3`. It still needs that library, now installed separately.

**[Browse the gallery](https://jfjordanfarr.github.io/live-documentation-examples/)** for 17 unofficial maps of open-source projects and a link to Live Documentation itself.

## Explore a map

Open a map from the gallery. Turn the mouse wheel over a white building to go inside, then over a file to see what it uses and what uses it. Turn the wheel back to come out. Dark buildings represent things outside the scan.

The triangle beside a number at the top opens **Stories**. Press play at the bottom to see the project change over time. Turn on **Sound** to hear the changes. Send a link with **Share view**.

Large maps can be slow to open. Check the size beside **Keep the file** in the gallery. Click it to save an HTML copy for offline use. **Take the empty one** downloads a [scanner](https://jfjordanfarr.github.io/live-documentation-examples/live-documentation-scanner.html) instead. Open it in Chrome or Edge to map your own folder. Your files stay on your computer.

## Where the maps come from

[Live Documentation](https://github.com/jfjordanfarr/Live-Documentation) reads the public files without building or running the programs. [NVDA's board](nvda/board.md) shows how the layout and stories are added. The gallery links to the source versions and lists their licenses.

## Build a map

Build the Requests map with Git, Node.js 26 and Bash.

```bash
git clone --filter=blob:none --sparse https://github.com/jfjordanfarr/Live-Documentation.git
git clone https://github.com/jfjordanfarr/live-documentation-examples.git
cd Live-Documentation
git sparse-checkout add packages scripts
npm ci --ignore-scripts
npm run build
cd ../live-documentation-examples
LIVE_DOCUMENTATION=../Live-Documentation node build.mjs requests
```

Open `site/requests.html`. The build can overwrite changes in `work/`. Omitting `requests` builds the whole collection and can use several gigabytes of disk space.

## Add a map

Copy the Requests entry in [examples.json](examples.json). Fill in the new project's details, including its exact commit and `licence`. Set `history` to `day`, `week` or `month`, or omit it to map only that version. For several repositories, see `parts` under `samtools`.

A folder named after the entry can hold a [board.md](t3code/board.md) and [settings.json](t3code/settings.json). If you supply both, set `"board": "board.md"` and include `"board.md"` in `"exclude"` to keep it out of the file list.

Run the build with the new name. The [publishing workflow](.github/workflows/pages.yml) lists the maps that built successfully.

This repository is [MIT licensed](LICENSE). Each project keeps its own license.
