# Unofficial map of Prometheus

## Metadata
- Layer: 3

## Authored
### Purpose
How the numbers of a thousand computers are collected, kept and asked, and who is woken when one of them is wrong.

### Notes
Written on December 31, 2026 from the project's own documents and from its changes in git. The project did not make this map and does not endorse it.

## Declared

### Things

#### `YOUR-COMPUTERS`
- Kind: your-computers
- Holds: `your-servers`

#### `PROMETHEUS`
- Kind: prometheus
- Holds: `discovery`, `scrape`, `tsdb`, `storage`, `server`, `promql`, `rules`, `notifier`, `api`, `page`, `model`, `config`

#### `AFTERWARDS`
- Kind: afterwards
- Holds: `alertmanager`

#### `AROUND-IT`
- Kind: around-it
- Holds: `documents`, `workshop`

#### `your-servers`
- Kind: outside
- About: Each shows its numbers on a page of its own: how busy, how full, how many errors.

#### `discovery`
- Kind: code
- About: Finds out which computers there are, in thirty kinds of clouds and lists.
- From: `discovery`

#### `scrape`
- Kind: code
- About: Reads their pages, every few seconds.
- From: `scrape`

#### `tsdb`
- Kind: database
- About: Keeps the numbers, packed small.
- From: `tsdb`

#### `storage`
- Kind: code
- About: What reads and writes them, here or far away.
- From: `storage`

#### `server`
- Kind: program
- About: Starts everything.
- From: `cmd`

#### `promql`
- Kind: code
- About: The language in which one asks.
- From: `promql`

#### `rules`
- Kind: code
- About: Questions that are asked again and again.
- From: `rules`

#### `notifier`
- Kind: code
- About: Tells when one of them is answered with yes.
- From: `notifier`

#### `api`
- Kind: code
- About: The answers, for programs.
- From: `web`

#### `page`
- Kind: site
- About: The answers, for people.
- From: `web/ui`

#### `model`
- Kind: library
- About: What a number is, and what it is called.
- From: `model`

#### `config`
- Kind: code
- About: What somebody wrote about all this.
- From: `config`

#### `alertmanager`
- Kind: outside
- About: Decides whom to wake. A program of its own.

#### `documents`
- Kind: docs
- From: `documentation`

#### `workshop`
- Kind: tools
- From: `.`

### Connections
- `scrape` to `your-servers` over `HTTP`
- `notifier` to `alertmanager` over `HTTP`

## Legend
- `code` as cube
- `database` as drum
- `docs` as cube
- `library` as cube
- `outside` as cube
- `program` as cube
- `site` as cube
- `tools` as cube
- `your-computers` as violet
- `prometheus` as orange
- `afterwards` as blue
- `around-it` as grey

## Layout
- `your-servers` at 2.0, 2.0
- `discovery` at 2.0, 8.5
- `scrape` at 6.2, 8.5
- `tsdb` at 10.4, 8.5
- `storage` at 14.6, 8.5
- `server` at 2.0, 13.9
- `promql` at 6.2, 13.9
- `rules` at 10.4, 13.9
- `notifier` at 14.6, 13.9
- `api` at 2.0, 19.3
- `page` at 6.2, 19.3
- `model` at 10.4, 19.3
- `config` at 14.6, 19.3
- `alertmanager` at 20.5, 8.5
- `documents` at 20.5, 2.0
- `workshop` at 24.7, 2.0

## Stories

### How a full disk wakes somebody

1. `your-servers`: Every computer tells its numbers on a plain page, one line each. It does not have to know that anybody reads it.
2. `discovery`: Computers come and go. So Prometheus asks the cloud, or a list, which there are just now.
3. `scrape/scrape.go`: Then it visits each of them every few seconds and takes the numbers along.
4. `tsdb/head.go`: The newest hours are kept in memory. A number that is nearly the same as the one before takes little more than a byte.
5. `model/labels/`: Every number carries its name with it: which computer, which disk. No other file is used by so many, 215.
6. `promql/engine.go`: Somebody once wrote a question: will this disk be full in four hours? Here it is worked out from the numbers.
7. `rules/manager.go`: And asked again every minute, day and night.
8. `notifier`: Once the answer is yes it is said, and another program decides whose telephone rings.

### How it came to be

#### November 2012

1. `PROMETHEUS`: The first change, on November 24, 2012.

#### November 2014

2. `storage`: The numbers had been kept in somebody else's database. Now Prometheus keeps them itself.

#### May 2015

3. `promql`: The language is written anew, and gets a folder of its own.

#### July 2016

4. `server`: Version 1.0.

#### November 2017

5. `server`: Version 2.0, with a new way to keep the numbers. For two years it lives in a repository of its own.

#### August 2019

6. `tsdb`: Then it moves in here.

#### October 2019

7. `page`: The page on which one asks is begun again.

#### October 2022

8. `model`: One number can now hold a whole distribution: not only how long it took on average, but how often it took how long.

#### November 2024

9. `page`: Version 3.0, and the page is new once more.
