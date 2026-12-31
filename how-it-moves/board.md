# How Live Documentation moves

## Metadata
- Layer: 3

## Authored
### Purpose
How the scanning page reaches a computer and reads a folder there. This checkout is one system. Open `live-documentation` to explore the code, including the command line, tests and examples.

### Notes
The [Pages workflow](.github/workflows/pages.yml) checks out this repository, generates its scan and publishes the Explorer. The [site builder](scripts/live-documentation/visualize-static.ts) includes a second page, `live-documentation-scanner.html`. The download ends at the browser. Save that file and you can disconnect before choosing a folder.

The [scanner builder](packages/explorer/src/shared/scannerBuilder.ts) packs the Tree-sitter runtime in WebAssembly and eight language grammars into that file. C# and PowerShell come from this repository, the other six from `@vscode/tree-sitter-wasm`. The computer reads the selected files locally. It sends neither the files nor the scan to Pages.

Only the repository has a folder in this scan. The other pieces and their connections describe this delivery path by hand. A package named in a repository manifest need not ship in the page.

## Declared

### Things

#### `GITHUB`
- Kind: cloud
- Holds: `live-documentation`, `github-actions`, `github-pages`
- Links: [GitHub Actions](https://github.com/jfjordanfarr/Live-Documentation/actions)

#### `LOCAL`
- Holds: `browser`, `selected-folder`, `web-tree-sitter`, `grammars`

#### `live-documentation`
- Kind: repository
- From: `.`
- Links: [GitHub repository](https://github.com/jfjordanfarr/Live-Documentation), [Main branch](https://github.com/jfjordanfarr/Live-Documentation/tree/main)

#### `github-actions`
- Kind: runner

#### `github-pages`
- Kind: site
- Serves: `https://jfjordanfarr.github.io/Live-Documentation/live-documentation-scanner.html` (address)
- Links: [Live Explorer](https://jfjordanfarr.github.io/Live-Documentation/)

#### `browser`
- Kind: local-scanner

#### `selected-folder`
- Kind: input

#### `web-tree-sitter`
- Kind: library
- Links: [Tree-sitter docs](https://tree-sitter.github.io/tree-sitter/)

#### `grammars`
- Kind: library

### Connections
- `github-actions` to `live-documentation` over `actions/checkout`
- `github-actions` to `github-pages` over `actions/deploy-pages`
- `browser` to `github-pages.https://jfjordanfarr.github.io/Live-Documentation/live-documentation-scanner.html` over `initial HTML download`
- `browser` to `selected-folder` over `local file reads`
- `browser` depends on `web-tree-sitter` over `bundled Tree-sitter runtime (.wasm)`
- `browser` depends on `grammars` over `eight bundled WebAssembly grammars`

## Legend
- `repository` as cube
- `runner` as cube
- `site` as sheet
- `local-scanner` as cube
- `input` as sheet

## Layout
- `live-documentation` at 3, 4
- `github-actions` at 8, 9
- `github-pages` at 13, 4
- `browser` at 21, 4
- `selected-folder` at 27, 4
- `web-tree-sitter` at 18, 10
- `grammars` at 24, 10

## Stories

### From the map to its room

1. `packages/explorer/src/client/views/passageStage.ts`: You turn the wheel back on a 2D map. First the map only gets smaller. Once it is a third smaller than when you see it whole, this file takes over, and the map begins to turn.
2. `packages/explorer/src/client/views/handTurn.ts#HandTurn`: No film starts. The picture is as far along as your hand: about five notches from one end to the other, and back again when your hand goes back.
3. `packages/explorer/src/client/views/perspectiveTransition.ts#captureLocalScene`: Before anything moves, it notes where every card, line and outline stands. The finished room is already waiting behind the map.
4. `packages/explorer/src/client/views/passage.ts#floorPlane`: The idea under all of it. The map is the floor of that room, seen from straight above. One floor, seen from two places: so every picture in between is a true one.
5. `packages/explorer/src/client/views/perspectiveTransition.ts#animatePerspective`: So the map itself leans back, like a sheet of paper. Before, every card was copied first and the copies were turned. Over this repository you waited three seconds for that. Now it is under one.
6. `packages/explorer/src/client/views/perspectiveGeometry.ts#perspectivePhases`: First the cards fold into balls. Only then do the balls go to their places. Never both at once, so that your eye has one thing to follow.
7. `packages/explorer/src/client/views/perspectiveGeometry.ts#gatherWire`: While the cards fold, all the lines between two files draw together into the one line that the room has for them.
8. `packages/explorer/src/client/views/localView/directory-bands.ts#foldersHolding`: The outlines had to mean the same in both. This finds the folders that wear a skin in the room, by the same rule by which the map draws an outline.
9. `packages/explorer/src/client/views/perspectiveContours.ts#movingContours`: Then an outline can become a skin. It lets go of its corners, travels with its files, and is round them when they arrive. It is one shape all the way, worked out anew for each picture.
10. `tests/e2e/passage-room-3d.spec.ts`: A test turns the wheel, stops halfway, comes back, and checks that nothing of the way is left on the map.

### Into a ball

1. `packages/explorer/src/client/views/passageStage.ts#createPassage`: In the room you point at a ball and turn the wheel. At first you only come nearer. From about the third notch on, the way leads into that ball.
2. `packages/explorer/src/client/views/localView/types.ts#LocalViewApi`: The map of that file is laid out before you see it, and moved so that the file's name stands where your pointer is.
3. `packages/explorer/src/client/views/passage.ts#keeping`: The hard part. A card lies on one spot of the floor and its ball hangs over another, so on the way the file swung 270 pixels aside and came back. These few lines slide the floor along instead. The file stays, and the rest moves round it.
4. `packages/explorer/src/client/views/perspectiveTransition.ts#animatePerspective`: From here it is the same turn as from the map to the room, run backwards. There is no second one.
5. `packages/explorer/src/client/views/forceGraphCamera.ts#stepBackFactor`: A press keeps still as well. The camera steps back from the ball you pressed, and only as far as it takes to see what it is joined to.
6. `packages/explorer/src/client/views/forceGraphCamera.ts#slideFromUnder`: The picture slides aside only where something the ball is joined to would lie under the panel, and then by the least.
7. `tests/e2e/passage-room-3d.spec.ts`: A test goes into a ball by the wheel. It fails if the card's name moves by two pixels on the way.

### Out to the World Map

1. `packages/explorer/src/client/views/passage.ts`: The World Map, the room and the 2D map each have a camera of their own. This file holds what joins them: a building, its room and its map all stand on one floor.
2. `packages/explorer/src/client/views/passage.ts#ABOVE`: The 2D map is that floor seen from straight above. This one line says so.
3. `packages/explorer/src/client/views/passage.ts#backFrom`: How far out you are is read off your screen: how large that floor looks. So you can stop anywhere, and there is no mode to be in.
4. `packages/explorer/src/client/views/worldMap/index.ts#WorldMapView`: The streets outside the room are the World Map itself, seen through the room's camera. Turn the room, and they turn with it.
5. `packages/explorer/src/client/views/passage.ts#openAt`: Step back further, and the building closes over its room. Once it is shut, you are on the World Map.
6. `packages/explorer/src/client/views/passageStage.ts#createPassage`: It remembers where you stepped out. Turn the wheel the other way, and you are back in the same room, as large as you left it.
7. `packages/explorer/src/client/views/passageStage.ts#createPassage`: The World Map button takes the same road, by itself.
8. `tests/e2e/passage-room-3d.spec.ts`: One test rides the wheel from the map through the room to the World Map, and back into the same map.
