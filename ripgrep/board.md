# Unofficial map of ripgrep

## Metadata
- Layer: 3

## Authored
### Purpose
How a program looks for a word in every file of a folder, faster than one can think of the next word.

### Notes
Written on December 31, 2026 from the project's own documents and from its changes in git. The project did not make this map and does not endorse it.

## Declared

### Things

#### `THE-PROGRAM`
- Kind: the-program
- Holds: `rg`

#### `ITS-PARTS`
- Kind: its-parts
- Holds: `ignore`, `globset`, `searcher`, `matcher`, `regex`, `pcre2`, `printer`, `cli`

#### `AROUND-IT`
- Kind: around-it
- Holds: `grep`, `tests`, `benchsuite`, `workshop`

#### `rg`
- Kind: program
- About: What one types: which folders, which pattern, how to show what is found.
- From: `crates/core`

#### `ignore`
- Kind: library
- About: Goes through folders and leaves out what .gitignore says.
- From: `crates/ignore`

#### `globset`
- Kind: library
- About: Many patterns for file names, tried at once.
- From: `crates/globset`

#### `searcher`
- Kind: library
- About: Goes through a file, line by line or all at once.
- From: `crates/searcher`

#### `matcher`
- Kind: library
- About: What any pattern engine has to be able to do.
- From: `crates/matcher`

#### `regex`
- Kind: library
- About: The pattern engine that is used unless one asks for another.
- From: `crates/regex`

#### `pcre2`
- Kind: library
- About: The other one, which can do more and is slower.
- From: `crates/pcre2`

#### `printer`
- Kind: library
- About: Shows what was found, in colour, or as JSON for another program.
- From: `crates/printer`

#### `cli`
- Kind: library
- About: Small things a program in a terminal needs.
- From: `crates/cli`

#### `grep`
- Kind: library
- About: All the parts under one name, for other programs.
- From: `crates/grep`

#### `tests`
- Kind: tests
- About: Runs the program and reads what it says.
- From: `tests`

#### `benchsuite`
- Kind: tools
- About: How fast it is beside grep, git grep and others.
- From: `benchsuite`

#### `workshop`
- Kind: tools
- About: How it is built and published.
- From: `.`

### Connections
_No connections declared_

## Legend
- `library` as cube
- `program` as cube
- `tests` as cube
- `tools` as cube
- `the-program` as orange
- `its-parts` as green
- `around-it` as grey

## Layout
- `rg` at 2.0, 2.0
- `ignore` at 2.0, 8.5
- `globset` at 6.2, 8.5
- `searcher` at 10.4, 8.5
- `matcher` at 14.6, 8.5
- `regex` at 2.0, 13.9
- `pcre2` at 6.2, 13.9
- `printer` at 10.4, 13.9
- `cli` at 14.6, 13.9
- `grep` at 20.5, 2.0
- `tests` at 24.7, 2.0
- `benchsuite` at 20.5, 7.4
- `workshop` at 24.7, 7.4

## Stories

### How a word is found

1. `crates/core/main.rs`: Somebody types `rg word`. Here it begins, and here it is decided whether one thread will do or several are worth it.
2. `ignore`: It goes through the folder and all folders in it, and skips what nobody wants to search: what .gitignore names, hidden files, pictures and programs.
3. `globset`: A .gitignore can hold hundreds of patterns. They are made into one, so that each file name has to be looked at once only.
4. `searcher`: Each file is read in large pieces, and the question is first whether the word is in the piece at all. Lines are only looked for once it is.
5. `crates/matcher/src/lib.rs`: What a pattern is, the searcher does not know. It only knows this file, which says what one can ask of any pattern engine.
6. `regex`: So there can be two engines. This one is the usual one.
7. `crates/printer/src/standard.rs`: What was found is shown with the file's name, the line and the word in colour. No file here uses more of the others.

### How it came to be

#### February 2016

1. `workshop`: The first change, on February 27, 2016.

#### September 2016

2. `globset`: Version 0.1 comes out in September. Two weeks later the patterns for file names are taken out into a library of their own.

#### October 2016

3. `ignore`: Then going through folders, so that other programs can have it too.

#### August 2018

4. `ITS-PARTS`: The middle of the program is written anew as parts: searcher, matcher, regex, pcre2, printer. 18,010 lines in one change.

#### February 2020

5. `ITS-PARTS`: All of them move into one folder, crates. 113 files get a new address.

#### September 2023

6. `printer`: What is found can be a link now: a press on it opens the file at that line.

#### November 2023

7. `rg`: The part that reads what one typed is written anew by hand, and a large library can go.
