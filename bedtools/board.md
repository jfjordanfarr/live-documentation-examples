# Unofficial map of bedtools

## Metadata
- Layer: 3

## Authored
### Purpose
Forty small programs that compare stretches of a genome, and what they share.

### Notes
Written on December 31, 2026 from the project's own documents and from its changes in git. The project did not make this map and does not endorse it. Its sample files are left out.

## Declared

### Things

#### `THE-PROGRAM`
- Kind: the-program
- Holds: `bedtools`

#### `WHAT-ALL-USE`
- Kind: what-all-use
- Holds: `utils`, `htslib`

#### `AROUND-IT`
- Kind: around-it
- Holds: `tests`, `docs`, `workshop`

#### `bedtools`
- Kind: program
- About: One program with some forty words one can say to it, each with a folder of its own.
- From: `src`

#### `utils`
- Kind: library
- About: Reads the files, keeps what was read, compares.
- From: `src/utils`

#### `htslib`
- Kind: copy
- About: A copy of the library SAMtools is built on, to read its formats.
- From: `src/utils/htslib`

#### `tests`
- Kind: tests
- From: `test`

#### `docs`
- Kind: docs
- About: A page for each of the forty.
- From: `docs`

#### `workshop`
- Kind: tools
- About: How it is built.
- From: `.`

### Connections
_No connections declared_

## Legend
- `copy` as cube
- `docs` as cube
- `library` as cube
- `program` as cube
- `tests` as cube
- `tools` as cube
- `the-program` as orange
- `what-all-use` as green
- `around-it` as grey

## Layout
- `bedtools` at 2.0, 2.0
- `utils` at 2.0, 8.5
- `htslib` at 6.2, 8.5
- `tests` at 14.5, 2.0
- `docs` at 18.7, 2.0
- `workshop` at 14.5, 7.4

## Stories

### What it does

1. `src/bedtools.cpp`: A stretch of a genome is three things: which chromosome, from where, to where. Somebody has two long lists of them and types `bedtools intersect`. This file knows the word, as it knows all the others, and leads to 45 files.
2. `src/intersectFile/`: Which stretches of the one list lie on a stretch of the other? With this question one learns, for example, whether a change in somebody's genome lies in a gene.
3. `src/closestFile/`: And if none lies on it, which is the nearest?
4. `src/coverageFile/`: How much of a stretch is covered at all?
5. `src/utils/FileRecordTools/`: The lists come in a dozen formats. They are all made alike in here.
6. `htslib`: For the packed formats it carries a copy of another library. The map of SAMtools shows the original.

### How it came to be

#### April 2009

1. `bedtools`: The first change, on April 9, 2009: a few programs, each for one question.

#### January 2011

2. `bedtools`: Everything is tidied up for one reason: it is about to be put where everybody can see it.

#### July 2012

3. `docs`: The documents become a site, with pictures of what each word does.

#### August 2016

4. `utils`: A way of keeping text that was written for speed is taken out again, in 107 files. The ordinary one had become just as quick.

#### March 2019

5. `htslib`: It learns to read CRAM, by carrying the library that can.
