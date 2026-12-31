# Unofficial map of Apache Commons Lang

## Metadata
- Layer: 3

## Authored
### Purpose
The small things that Java itself leaves out, collected since 2002, and what holds them together.

### Notes
Written on December 31, 2026 from the project's own documents and from its changes in git. The project did not make this map and does not endorse it.

## Declared

### Things

#### `THE-LIBRARY`
- Kind: the-library
- Holds: `lang3`, `builder`, `function`, `time`, `concurrent`, `reflect`

#### `AROUND-IT`
- Kind: around-it
- Holds: `tests`, `workshop`

#### `lang3`
- Kind: library
- About: Text, numbers, arrays, objects: the small helpers most programs need sooner or later.
- From: `src/main/java/org/apache/commons/lang3`

#### `builder`
- Kind: library
- About: Writes the methods every class needs and nobody likes to write.
- From: `src/main/java/org/apache/commons/lang3/builder`

#### `function`
- Kind: library
- About: Functions that are allowed to fail.
- From: `src/main/java/org/apache/commons/lang3/function`

#### `time`
- Kind: library
- About: Dates written and read, quickly and by several threads at once.
- From: `src/main/java/org/apache/commons/lang3/time`

#### `concurrent`
- Kind: library
- About: Things that several threads wait for or share.
- From: `src/main/java/org/apache/commons/lang3/concurrent`

#### `reflect`
- Kind: library
- About: Looks at a class from the inside while the program runs.
- From: `src/main/java/org/apache/commons/lang3/reflect`

#### `tests`
- Kind: tests
- About: More files than the library itself has.
- From: `src/test`

#### `workshop`
- Kind: tools
- About: How it is built and published.
- From: `.`

### Connections
_No connections declared_

## Legend
- `library` as cube
- `tests` as cube
- `tools` as cube
- `the-library` as green
- `around-it` as grey

## Layout
- `lang3` at 2.0, 2.0
- `builder` at 6.2, 2.0
- `function` at 10.4, 2.0
- `time` at 2.0, 7.4
- `concurrent` at 6.2, 7.4
- `reflect` at 10.4, 7.4
- `tests` at 17.0, 2.0
- `workshop` at 17.0, 7.4

## Stories

### What stands where

1. `src/main/java/org/apache/commons/lang3/StringUtils.java`: Is this text empty? Does it hold a number? What stands between these two brackets? Java programs ask such things all day. 83 files here use this one.
2. `src/main/java/org/apache/commons/lang3/ArrayUtils.java`: The same for arrays: add one, take one out, find one, turn it round.
3. `builder`: Two objects are equal when what is in them is equal, and somebody has to write that down for every class. The builders do it in a line for each field.
4. `src/main/java/org/apache/commons/lang3/builder/ToStringStyle.java`: How an object looks when it is printed. There are several styles, and 40 files use this one.
5. `time`: Java's own way of writing a date could not be used by two threads at once. This one can.
6. `function`: A newer part. Java's functions may not fail in the way files and networks do; these may.
7. `tests`: 669 of the files here are Java, and more than half of those only try the others out.

### How it came to be

#### July 2002

1. `lang3`: On July 19, 2002 the first files are copied out of a sandbox where several projects had tried things.

#### September 2002

2. `builder`: The builder that decides whether two objects are equal arrives in September.

#### January 2003

3. `time`: A date writer that several threads can share.

#### December 2009

4. `lang3`: Everything moves from lang to lang3, so that the old and the new can live in one program. The change says of itself: "Build will fail (probably)".

#### January 2010

5. `workshop`: The files go to where Java projects keep them by now: src/main/java.

#### June 2020

6. `function`: Functions that may fail get a folder of their own, and streams as well.

#### December 2026

7. `lang3`: After 24 years it is busier than ever: 1,422 changes this year.
