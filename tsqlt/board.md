# Unofficial map of tSQLt

## Metadata
- Layer: 3

## Authored
### Purpose
Tests for SQL Server, written in the language of the database itself.

### Notes
Written on December 31, 2026 from the project's own documents and from its changes in git. The project did not make this map and does not endorse it.

## Declared

### Things

#### `A-DATABASE`
- Kind: a-database
- Holds: `your-procedures`

#### `TSQLT`
- Kind: tsqlt
- Holds: `tsqlt-source`, `clr`

#### `ITS-OWN-TESTS`
- Kind: its-own-tests
- Holds: `tests`, `tests-sa`

#### `AROUND-IT`
- Kind: around-it
- Holds: `build`, `ci`, `examples`

#### `KEPT`
- Kind: kept
- Holds: `experiments`, `snippets`, `workshop`

#### `your-procedures`
- Kind: outside
- About: What somebody wrote and wants to be sure of.

#### `tsqlt-source`
- Kind: code
- About: One file for each procedure and function.
- From: `Source`

#### `clr`
- Kind: code
- About: C#, for the few things SQL cannot do.
- From: `tSQLtCLR`

#### `tests`
- Kind: tests
- About: tSQLt tried with itself.
- From: `Tests`

#### `tests-sa`
- Kind: tests
- About: Those that need to be allowed everything.
- From: `Tests.SA`

#### `build`
- Kind: tools
- About: Makes one long script of all the files.
- From: `Build`

#### `ci`
- Kind: tools
- About: Tries it on every version of SQL Server.
- From: `CI`

#### `examples`
- Kind: docs
- From: `Examples`

#### `experiments`
- Kind: docs
- About: What was tried out, and left here.
- From: `Experiments`

#### `snippets`
- Kind: docs
- About: Ready-made lines for an editor.
- From: `Snippets`

#### `workshop`
- Kind: tools
- From: `.`

### Connections
- `tsqlt-source` to `your-procedures` over `runs them, and puts everything back`

## Legend
- `code` as cube
- `docs` as cube
- `outside` as cube
- `tests` as cube
- `tools` as cube
- `a-database` as blue
- `tsqlt` as orange
- `its-own-tests` as green
- `around-it` as grey
- `kept` as grey

## Layout
- `your-procedures` at 2.0, 2.0
- `tsqlt-source` at 2.0, 8.5
- `clr` at 6.2, 8.5
- `tests` at 14.5, 8.5
- `tests-sa` at 18.7, 8.5
- `build` at 14.5, 2.0
- `ci` at 18.7, 2.0
- `examples` at 22.9, 2.0
- `experiments` at 2.0, 15.0
- `snippets` at 6.2, 15.0
- `workshop` at 10.4, 15.0

## Stories

### How a test is run

1. `your-procedures`: A procedure works out what a customer still owes. To try it one needs customers and orders, and must not disturb the real ones.
2. `Source/tSQLt.NewTestClass.ssp.sql`: One makes a place for the tests. 87 files of tSQLt's own tests begin with it.
3. `Source/tSQLt.FakeTable.ssp.sql`: Now the trick: the real table steps aside, and an empty one with the same name takes its place. One puts in two orders, and nothing else has to be right.
4. `Source/tSQLt.SpyProcedure.ssp.sql`: A procedure that would send a mail is replaced as well, by one that only writes down that it was called.
5. `Source/tSQLt.AssertEqualsTable.ssp.sql`: Is what came out what should have come out? Two tables are laid side by side, and the rows that differ are shown.
6. `Source/Run_Methods.sql`: This runs all of it. Each test happens inside a transaction that is undone at the end, so the database is as it was.

### How it came to be

#### July 2008

1. `workshop`: The first version, on July 27, 2008.

#### May 2010

2. `clr`: What SQL cannot do is written in C#.

#### November 2011

3. `tsqlt-source`: One long script becomes many files, one for each thing.

#### February 2012

4. `Source/tSQLt.SpyProcedure.ssp.sql`: Procedures can be replaced for the time of a test.

#### June 2013

5. `Source/tSQLt.ExpectException.ssp.sql`: A test can say that something has to go wrong.

#### January 2016

6. `tests-sa`: Tests that need to be allowed everything are kept apart from the others.

#### December 2021

7. `Source/Run_Methods.sql`: Some things cannot be undone by a transaction. Tests of those can now do without one.
