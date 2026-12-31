# Unofficial map of dbatools

## Metadata
- Layer: 3

## Authored
### Purpose
More than seven hundred commands that people who look after SQL Server have written for one another.

### Notes
Written on December 31, 2026 from the project's own documents and from its changes in git. The project did not make this map and does not endorse it.

## Declared

### Things

#### `A-PERSON-AT-WORK`
- Kind: a-person-at-work
- Holds: `administrator`

#### `DBATOOLS`
- Kind: dbatools
- Holds: `commands`, `shared`, `bundled`

#### `THE-SERVERS`
- Kind: the-servers
- Holds: `sql-servers`

#### `AROUND-IT`
- Kind: around-it
- Holds: `tests`, `github`, `workshop`

#### `administrator`
- Kind: person
- About: Looks after many database servers and would rather type a line than press a hundred buttons.

#### `commands`
- Kind: code
- About: One file for each command, and its name says what it does.
- From: `public`

#### `shared`
- Kind: code
- About: What the commands have in common.
- From: `private`

#### `bundled`
- Kind: data
- About: Lists and SQL scripts that come along.
- From: `bin`

#### `sql-servers`
- Kind: outside
- About: Old ones and new ones, here and in a data centre.

#### `tests`
- Kind: tests
- About: For nearly every command one that tries it on a real server.
- From: `tests`

#### `github`
- Kind: tools
- About: Where hundreds of people send their changes.
- From: `.github`

#### `workshop`
- Kind: tools
- From: `.`

### Connections
- `administrator` to `commands` over `PowerShell`
- `commands` to `sql-servers` over `SQL Server's own library`

## Legend
- `code` as cube
- `data` as cube
- `outside` as cube
- `person` as figure
- `tests` as cube
- `tools` as cube
- `a-person-at-work` as violet
- `dbatools` as orange
- `the-servers` as blue
- `around-it` as grey

## Layout
- `administrator` at 2.0, 2.0
- `commands` at 2.0, 8.5
- `shared` at 6.2, 8.5
- `bundled` at 2.0, 13.9
- `sql-servers` at 14.5, 8.5
- `tests` at 14.5, 2.0
- `github` at 18.7, 2.0
- `workshop` at 22.9, 2.0

## Stories

### What stands where

1. `administrator`: Somebody has to move all databases of an old server to a new one, tonight, and nothing may be lost.
2. `public/Start-DbaMigration.ps1`: They type one line, and this file does it: databases, logins, jobs, settings, each by the command that knows how. It calls 34 other files.
3. `public/Copy-DbaDatabase.ps1`: One of them. It works just as well alone.
4. `public/Connect-DbaInstance.ps1`: Before anything can be done one has to be let in. 702 files begin here, so if something is wrong with it, everything is.
5. `private/functions/flowcontrol/Stop-Function.ps1`: And if something goes wrong, 714 files end here. It decides whether the whole evening stops, or only this one database is passed over and the rest goes on.
6. `tests`: 793 files that try the others out.
7. `dbatools.psm1`: What makes one thing of it all: this file loads every other.

### How it came to be

#### February 2015

1. `workshop`: On February 3, 2015 somebody shares the scripts they had written to move databases.

#### September 2015

2. `workshop`: The scripts become a module that can be installed.

#### February 2017

3. `shared`: Many people send commands by now, and each fails in its own way. From here on they fail alike.

#### May 2017

4. `commands`: All commands get a new name, from Sql to Dba. 2017 has 7,399 changes, more than any year since.

#### June 2019

5. `commands`: Version 1.0, after four years.

#### January 2023

6. `DBATOOLS`: What one may use and what is only for the module itself get a folder each. 918 files move.
