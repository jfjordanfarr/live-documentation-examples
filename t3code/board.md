# Unofficial map of T3 Code

## Metadata
- Layer: 3

## Authored
### Purpose
How the parts of T3 Code stand to one another, for somebody who meets it for the first time. Made by reading its public source. Not affiliated with, endorsed by or maintained by T3 Tools, Inc.

### Notes
Written on December 31, 2026 from the repository's own documents (AGENTS.md, docs/internals). The wires between the apps are drawn by hand, since the scan does not follow Effect's remote calls from file to file. The code that is only kept to be read, `.repos`, is left out of the scan and stands as two black boxes.

## Declared

### Things

#### `YOUR-MACHINE`
- Kind: machine
- Holds: `server`, `desktop`, `agents`

#### `YOUR-SCREENS`
- Kind: screens
- Holds: `web`, `mobile`, `mobile-nitro`

#### `CLOUD`
- Kind: cloud
- Holds: `infra`, `marketing`

#### `SHARED-CODE`
- Kind: shared
- Holds: `client-runtime`, `contracts`, `shared`, `packages`, `workshop`

#### `ONLY-TO-READ`
- Kind: borrowed
- Holds: `effect`, `alchemy`

#### `server`
- Kind: app
- About: Runs beside your code, holds every thread, and starts the coding agents.
- From: `apps/server`
- Links: [T3 Code on GitHub](https://github.com/pingdotgg/t3code)

#### `desktop`
- Kind: app
- About: The Electron app: it brings a server and shows the web app.
- From: `apps/desktop`

#### `agents`
- Kind: tools
- About: Claude Code, Codex, Cursor and the others. They are not in this repository.

#### `web`
- Kind: app
- About: The threads as one sees them in a browser and in the desktop app.
- From: `apps/web`

#### `mobile`
- Kind: app
- About: The phone app, in React Native.
- From: `apps/mobile`

#### `mobile-nitro`
- Kind: app
- About: The phone app anew, with native views.
- From: `apps/mobile-nitro`

#### `infra`
- Kind: service
- About: T3 Connect's relay, the status page, and what they are deployed with.
- From: `infra`

#### `marketing`
- Kind: site
- About: The public site.
- From: `apps/marketing`

#### `client-runtime`
- Kind: library
- About: What every client does that is not drawing.
- From: `packages/client-runtime`

#### `contracts`
- Kind: library
- About: The words that server and clients say to each other.
- From: `packages/contracts`

#### `shared`
- Kind: library
- From: `packages/shared`

#### `packages`
- Kind: library
- About: A small package for each agent, each place code is kept, and each issue tracker.
- From: `packages`

#### `workshop`
- Kind: tools
- About: What keeps the rest in order: the build, the checks written for this one repository, tests with real agents, and the documents.
- From: `.`

#### `effect`
- Kind: copy
- About: Effect's source, 4,539 files, kept so that agents can read it. Nothing imports it.

#### `alchemy`
- Kind: copy
- About: Alchemy's source, 24,959 files, kept so that agents can read it. Nothing imports it.

### Connections
- `web` to `server` over `WebSocket`
- `mobile` to `server` over `WebSocket`
- `mobile-nitro` to `server` over `WebSocket`
- `desktop` to `server` over `starts it`
- `server` to `agents` over `ACP or the agent's own protocol`
- `server` to `infra` over `T3 Connect tunnel`
- `web` to `infra` over `asks for a grant`
- `mobile` to `infra` over `asks for a grant`

## Legend
- `app` as cube
- `service` as cube
- `site` as cube
- `library` as cube
- `tools` as cube
- `copy` as cube
- `machine` as orange
- `screens` as blue
- `cloud` as violet
- `shared` as green
- `borrowed` as grey

## Layout
- `web` at 2, 2
- `mobile` at 6, 2
- `mobile-nitro` at 10, 2
- `server` at 4, 8
- `desktop` at 8.5, 8
- `agents` at 4, 12.5
- `infra` at 16, 4
- `marketing` at 16, 8
- `client-runtime` at 2, 17.5
- `contracts` at 5.4, 17.5
- `shared` at 8.4, 17.5
- `packages` at 11.8, 17.5
- `workshop` at 15.4, 17.5
- `effect` at 20.5, 13.5
- `alchemy` at 20.5, 17

## Stories

### What stands where

1. `YOUR-MACHINE`: Everything happens on your own machine. The server holds the threads and starts Claude Code, Codex, Cursor and the others, which are not in here.
2. `apps/server/src/server.ts`: One file puts the server together. It uses 253 others.
3. `web` to `server`: Browser, phone and desktop talk to it over one WebSocket.
4. `apps/server/src/ws.ts`: Here it comes in.
5. `contracts`: What the two say to each other is written down once.
6. `packages/contracts/src/baseSchemas.ts`: The most used file of all: 2,553 files stand on it.
7. `client-runtime`: Whatever every client does that is not drawing is here. So three clients share one behaviour.
8. `apps/web/src/components/ChatView.tsx`: The screen one looks at all day. It uses 226 files.
9. `mobile-nitro`: The phone app a second time, with native views. The first one stands beside it.
10. `ONLY-TO-READ`: 29,498 further files, 71 of every 100, are copies of two libraries. Nothing imports them. They are there for agents to read.

### How it came to be

#### February 8, 2026

1. `desktop`: On February 7 begins a small desktop app. The first change is called "Monorepo electron init", the second "ugh".

#### February 15, 2026

2. `server`: A week later there is a server, and a page in the browser.

#### March 8, 2026

3. `shared`: What both need moves out into one place. 461 files.

#### May 30, 2026

4. `mobile`: On May 29 the phone app comes, in one change of 407 files.

#### June 7, 2026

5. `infra`: So that the phone finds your machine from anywhere: a relay in the cloud.

#### June 21, 2026

6. `client-runtime`: How a client connects is written anew, once for all of them. 625 files.

#### October 4, 2026

7. `server`: The heart is replaced. The new orchestrator touches 1,917 files in one change.

#### October 25, 2026

8. `server`: 11,000 tests are thrown out in one day, "so CI runs faster and flakes less". 258,735 lines.

#### November 22, 2026

9. `web`: The whole app learns other languages: 1,408 files.

#### December 6, 2026

10. `mobile-nitro`: The phone app begins again, as a trial: 1,197 files. The day after, 21,000 more tests go.

#### December 27, 2026

11. `contracts`: One file that led to all the others is taken away. 4,184 files now say exactly what they need.

#### December 31, 2026

12. `YOUR-SCREENS`: 528 changes in February, 9,496 in December. Half of all changes touch one file or two.
