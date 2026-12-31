# Unofficial map of utPLSQL

## Metadata
- Layer: 3

## Authored
### Purpose
Tests for programs that live inside an Oracle database, run by a program that lives there too.

### Notes
Written on December 31, 2026 from the project's own documents and from its changes in git. The project did not make this map and does not endorse it.

## Declared

### Things

#### `AN-ORACLE-DATABASE`
- Kind: an-oracle-database
- Holds: `your-packages`, `your-tests`, `api`, `core`, `expectations`, `reporters`

#### `AROUND-IT`
- Kind: around-it
- Holds: `tests`, `examples`, `workshop`

#### `your-packages`
- Kind: outside
- About: Programs in PL/SQL, the language of the database. Somebody wants to know whether they are right.

#### `your-tests`
- Kind: outside
- About: A package with a line such as `--%test(adds up the order)` above each procedure.

#### `api`
- Kind: code
- About: What one calls.
- From: `source/api`

#### `core`
- Kind: code
- About: Finds the tests, runs them, writes down how it went.
- From: `source/core`

#### `expectations`
- Kind: code
- About: Is it what it should be?
- From: `source/expectations`

#### `reporters`
- Kind: code
- About: Tells of it: to a person, to a build server, as a page.
- From: `source/reporters`

#### `tests`
- Kind: tests
- About: utPLSQL tried with itself.
- From: `test`

#### `examples`
- Kind: docs
- From: `examples`

#### `workshop`
- Kind: tools
- About: How it is installed, and its documents.
- From: `.`

### Connections
- `your-tests` to `your-packages`
- `api` to `your-tests` over `runs them`

## Legend
- `code` as cube
- `docs` as cube
- `outside` as cube
- `tests` as cube
- `tools` as cube
- `an-oracle-database` as blue
- `around-it` as grey

## Layout
- `your-packages` at 2.0, 2.0
- `your-tests` at 6.2, 2.0
- `api` at 2.0, 7.4
- `core` at 6.2, 7.4
- `expectations` at 10.4, 7.4
- `reporters` at 14.6, 7.4
- `tests` at 20.5, 2.0
- `examples` at 20.5, 7.4
- `workshop` at 24.7, 7.4

## Stories

### How a test is run

1. `your-tests`: A test is a procedure like any other, with a comment above it that begins with `--%test`. So nothing has to be registered anywhere.
2. `source/api/ut.pkb`: Somebody types `ut.run()`. This is where it arrives, and it leads to 53 other files.
3. `source/core/annotations/ut_annotation_manager.pkb`: The database keeps the source of every package in a table. It is read here, and the comments are found in it.
4. `source/core/ut_suite_manager.pkb`: From them comes a tree: which tests belong together, and what has to be done before and after.
5. `source/expectations/ut_expectation.tpb`: A test says `ut.expect(total).to_equal(42)`. Here the two are held against each other.
6. `source/expectations/data_values/ut_data_value.tps`: Numbers, dates, whole tables: they are all made into one kind of thing first, so that anything can be compared.
7. `reporters`: How it went is told by one of these, in green and red for a person or as a file for a machine.

### How it came to be

#### July 2016

1. `workshop`: Version 3 begins in July 2016 with an empty folder, and leaves the older ones behind.

#### October 2016

2. `expectations`: Saying what one expects, almost as one would say it aloud.

#### January 2017

3. `api`: What is meant to be used is parted from what is not.

#### March 2017

4. `source/core/coverage/`: It can say which lines of a program were never tried by any test.

#### May 2017

5. `workshop`: Version 3.0 on May 18, 2017.

#### April 2018

6. `source/core/ut_suite_builder.pkb`: Finding the tests gets a file of its own, since in large databases that had become slow.

#### April 2026

7. `workshop`: Nearly ten years on it is still looked after: version 3.2 in April.
