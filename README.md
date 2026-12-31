# Maps made with Live Documentation

Software you can walk through, from its World Map down to a single function, and through its past.

| | |
| --- | --- |
| **[T3 Code, an unofficial map](https://jfjordanfarr.github.io/live-documentation-examples/t3code/?scene)** | 12,308 files in 15 parts, and how they grew. Two walks: what stands where, and how it came to be. |
| **[A payment, there and back](https://jfjordanfarr.github.io/live-documentation-examples/payments/?scene)** | Six small systems in C#, SQL and JavaScript, and the way of one payment through them. |
| **[How Live Documentation moves](https://jfjordanfarr.github.io/live-documentation-examples/how-it-moves/?scene)** | Three stories told in its own source. |

No code of the mapped projects is kept in this repository. [examples.json](examples.json) names each source and the commit that is read. A folder beside it holds the board and the settings of that map.

## Make them yourself

You need Node.js 26, git, and [Live Documentation](https://github.com/jfjordanfarr/Live-Documentation) built from source beside this folder.

```bash
LIVE_DOCUMENTATION=../Live-Documentation node build.mjs payments
python3 -m http.server 8766 --bind 127.0.0.1 --directory site
```

Without a name it makes all of them. T3 Code is a download of 2.8 GB, and its past takes a while to read.

## Add one

1. Name it, its source and a commit in [examples.json](examples.json). `"history": "week"` tells its past week by week, `"day"` day by day.
2. Put a `settings.json` into a folder of that name, and a `board.md` if the source has none. [The boards here](t3code/board.md) are plain Markdown.
3. Push. The workflow builds the site and publishes it.

## Whose code it is

Each map shows names, comments and connections read from public source code, under that project's own licence. T3 Code is the work of T3 Tools, Inc. and is MIT licensed. This map of it is unofficial: it is not affiliated with, endorsed by or maintained by T3 Tools, Inc.

What is in this repository is MIT licensed.
