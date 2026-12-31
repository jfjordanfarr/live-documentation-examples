# Unofficial map of Brain Simulator III

## Metadata
- Layer: 3

## Authored
### Purpose
A program in which facts are stored as things and what they have to do with one another.

### Notes
Written on December 31, 2026 from the project's own documents and from its changes in git. The project did not make this map and does not endorse it. Its test pictures are left out.

## Declared

### Things

#### `THE-PROGRAM`
- Kind: the-program
- Holds: `windows`, `modules`, `agents`, `vision`

#### `WHAT-IT-KNOWS`
- Kind: what-it-knows
- Holds: `uks`, `uks-pages`

#### `OTHER-DOORS`
- Kind: other-doors
- Holds: `python`, `mac`, `workshop`

#### `OUTSIDE`
- Kind: outside
- Holds: `gpt`

#### `windows`
- Kind: program
- About: The window one sees, and what it opens.
- From: `BrainSimulator`

#### `modules`
- Kind: code
- About: What can be put into the brain, each part with a window of its own.
- From: `BrainSimulator/Modules`

#### `agents`
- Kind: code
- About: They go through what is known and tidy it up.
- From: `BrainSimulator/Modules/Agents`

#### `vision`
- Kind: code
- About: Finds edges, corners and shapes in a picture.
- From: `BrainSimulator/Modules/Vision`

#### `uks`
- Kind: library
- About: The Universal Knowledge Store: things, and how they are related.
- From: `UKS`

#### `uks-pages`
- Kind: docs
- About: The pages that explain it.
- From: `UKS/Documentation`

#### `python`
- Kind: code
- About: The same store, used from Python.
- From: `PythonProj`

#### `mac`
- Kind: program
- About: The beginning of one for the Mac.
- From: `BrainSimMAC`

#### `workshop`
- Kind: tools
- From: `.`

#### `gpt`
- Kind: outside
- About: A language model that can be asked for facts.

### Connections
- `modules` to `gpt` over `HTTPS`

## Legend
- `code` as cube
- `docs` as cube
- `library` as cube
- `outside` as cube
- `program` as cube
- `tools` as cube
- `the-program` as orange
- `what-it-knows` as green
- `other-doors` as grey
- `outside` as violet

## Layout
- `windows` at 2.0, 2.0
- `modules` at 6.2, 2.0
- `agents` at 2.0, 7.4
- `vision` at 6.2, 7.4
- `uks` at 14.5, 2.0
- `uks-pages` at 18.7, 2.0
- `python` at 14.5, 8.5
- `mac` at 18.7, 8.5
- `workshop` at 14.5, 13.9
- `gpt` at 2.0, 15.0

## Stories

### How it knows that Fido has four legs

1. `UKS/Thing.cs`: Everything is a thing: Fido, dog, leg, even the word "has". A thing knows its name and little more. 35 files use this one.
2. `UKS/Relationship.cs`: What makes it knowledge is what lies between two things. "Fido is a dog" is one of these, with Fido at the one end and dog at the other.
3. `UKS/UKS.Statement.cs`: Here such a sentence is put in, and it is looked whether it agrees with what is known already.
4. `UKS/UKS.Query.cs`: Somebody asks how many legs Fido has. Nobody ever said. But Fido is a dog and dogs have four, so the answer is found on the way up. Unless Fido is Tripper, who has three.
5. `modules`: All this can be used by modules that are put in and taken out while it runs.
6. `BrainSimulator/Modules/ModuleGPTInfo.cs`: This one asks a language model for facts and keeps them as things, where one can look at them.
7. `agents`: These go over it now and then: what is said twice is taken out, and what all dogs have is said once, of dogs.
8. `vision`: And this is to give it eyes.

### How it came to be

#### November 12, 2023

1. `windows`: The third Brain Simulator begins on November 9, 2023. The day after, everything there was in the one before is brought in, 2,476 files, and nearly half of it is thrown out again the same day.

#### December 10, 2023

2. `modules`: The window in which one puts in a sentence by hand is written anew.

#### April 14, 2024

3. `vision`: It begins to see: edges and corners first.

#### May 5, 2024

4. `uks`: The store becomes a library of its own, so that other programs can use it without the window.

#### May 19, 2024

5. `python`: Python can use it, and somebody begins one for the Mac.

#### June 2, 2024

6. `BrainSimulator/Modules/ModuleGPTInfo.cs`: It may ask a language model.

#### September 28, 2025

7. `agents`: The agents get a folder of their own.
