# Maps made with Live Documentation

<a href="https://jfjordanfarr.github.io/live-documentation-examples/"><img src="https://raw.githubusercontent.com/jfjordanfarr/Live-Documentation/main/docs/films/enter.webp" width="100%" alt="The map of Live Documentation itself. From above, a white building stands on a blue field among black ones. The picture goes in through its wall, into a room full of glowing balls, into one of them, and ends on a card with the functions of one file and the lines that join it to its neighbours. Then it goes all the way out again."></a>

One of these programs reads the screen aloud to people who can't see it. Another reads genomes, and another searches a whole folder for a word. Their files are public, so anybody may look at them, but a list of a few thousand file names doesn't tell you much. Here you can go in and look around.

**[See all the maps](https://jfjordanfarr.github.io/live-documentation-examples/)**

They are unofficial. The projects didn't make them, aren't connected with them and don't endorse them.

## Looking around

A building is a program, or a part of one, and the balls inside it are its files. Turn the mouse wheel over a building to go in, through its folders and down to a single file, where you see what it uses and what uses it. Turn the wheel back to come out. If you know a file's name you can search for it, and the picture goes there.

Most of these programs have been worked on for years, and their maps know it. Press play at the bottom to watch one grow, with the sound on if you like, since every file has a note of its own.

## Keeping one

Every map is a single HTML file. **Keep the file**, under the map, downloads it, and from then on it opens with a double-click, even without the internet.

For a map of your own, take [the empty scanner](https://jfjordanfarr.github.io/live-documentation-examples/live-documentation-scanner.html), which is a file like that too. Open it in Chrome or Edge and choose a folder. It's read on your computer and sent nowhere.

## Making them yourself

With Git and Node.js 26, get [Live Documentation](https://github.com/jfjordanfarr/Live-Documentation) and build it once. This makes the map of Requests, a small Python library:

```bash
git clone --filter=blob:none --sparse https://github.com/jfjordanfarr/Live-Documentation.git
git clone https://github.com/jfjordanfarr/live-documentation-examples.git
cd Live-Documentation && git sparse-checkout add packages scripts
npm ci --ignore-scripts && npm run build
cd ../live-documentation-examples
LIVE_DOCUMENTATION=../Live-Documentation node build.mjs requests
```

After some minutes it lies in `site/requests.html`. Without a name, `build.mjs` makes all of them, and since it downloads every project with its whole past first, that takes a while: T3 Code alone is 2.8 GB.

## Adding one

A map begins as an entry in [examples.json](examples.json), under the heading where it belongs:

```json
{
  "name": "requests",
  "title": "Requests",
  "about": "One sentence on what the software does.",
  "languages": ["Python"],
  "source": "https://github.com/psf/requests.git",
  "commit": "c184a0aa7339f34552864ca8adcd1b9b5191e9ea",
  "history": "month",
  "licence": "Apache 2.0"
}
```

`commit` is the version that gets read. `history` says whether the past is told by the `day`, the `week` or the `month`, and a map without it has no past.

That's enough for a map. If it needs more, make a folder with the same name. In it, `board.md` says which buildings there are, where they stand and what story they tell ([as here](t3code/board.md)), and `settings.json` says which files to leave out ([as here](t3code/settings.json)). Where you write both, the settings have to name the board, as that example does. Then run `node build.mjs` with the name, as above, and look at what comes out.

Once a change reaches `main`, [a GitHub workflow](.github/workflows/pages.yml) builds the maps and publishes the page.

## Whose code it is

It belongs to the people who wrote it. None of it is copied into this repository, and none of it is built or run: a map holds names, comments and connections read from the public source. Under each map stand its licence and a link to the exact version that was read.

What is in this repository is MIT licensed.
