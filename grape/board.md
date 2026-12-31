# Unofficial map of Grape

## Metadata
- Layer: 3

## Authored
### Purpose
How a Ruby program that answers questions over the web is put together from a few lines, and how Grape learned it.

### Notes
Written on December 31, 2026 from the project's own documents and from its changes in git. The project did not make this map and does not endorse it.

## Declared

### Things

#### `A-PROGRAM-WITH-GRAPE`
- Kind: a-program-with-grape
- Holds: `your-api`, `grape`

#### `OUTSIDE`
- Kind: outside
- Holds: `whoever-asks`, `rack`

#### `AROUND-IT`
- Kind: around-it
- Holds: `spec`, `benchmark`, `workshop`

#### `your-api`
- Kind: outside
- About: A few lines of Ruby that say which addresses there are and what each answers.

#### `grape`
- Kind: library
- About: Turns those lines into a program that answers.
- From: `lib`

#### `whoever-asks`
- Kind: outside
- About: A phone app, a page, another program.

#### `rack`
- Kind: outside
- About: The agreement by which Ruby programs and web servers speak to each other.

#### `spec`
- Kind: tests
- About: Nearly every file of the library has one here that tries it.
- From: `spec`

#### `benchmark`
- Kind: tools
- About: How fast it is, held against earlier versions and against others.
- From: `benchmark`

#### `workshop`
- Kind: tools
- About: What tells of a new version, and how it is checked.
- From: `.`

### Connections
- `whoever-asks` to `rack` over `HTTP`
- `rack` to `grape`
- `your-api` to `grape` over `class API < Grape::API`

## Legend
- `library` as cube
- `outside` as cube
- `tests` as cube
- `tools` as cube
- `a-program-with-grape` as orange
- `outside` as violet
- `around-it` as grey

## Layout
- `your-api` at 2.0, 2.0
- `grape` at 6.2, 2.0
- `whoever-asks` at 13.5, 2.0
- `rack` at 17.7, 2.0
- `spec` at 2.0, 9.0
- `benchmark` at 6.2, 9.0
- `workshop` at 10.4, 9.0

## Stories

### How a question is answered

1. `your-api`: Somebody writes a class with lines such as `get :status`. They read almost like a sentence, and there is no more to it than that.
2. `lib/grape/dsl/`: Each of those words is a method that lives in here. When Ruby reads the class it calls them one after the other, and they note down what was said.
3. `lib/grape/api.rb`: What was noted ends up in an API. 145 files name it, most of them tests.
4. `lib/grape/endpoint.rb`: For every address there is an endpoint. When a question comes in, this file has it checked, runs the few lines that were written for it, and has the answer made. It leads to 24 other files.
5. `lib/grape/validations/params_scope.rb`: Before those lines run, what was sent is held against what was asked for: which values there must be, and of what kind.
6. `lib/grape/middleware/`: The question goes through these on its way in, and the answer on its way out. One finds out which version is meant, one turns the answer into JSON, one catches what goes wrong.

### How it came to be

#### November 2010

1. `grape`: It begins in August 2010. In November the first API and the first endpoint come in one change, called "And the plan begins to reveal itself."

#### July 2012

2. `lib/grape/validations/`: What is sent can now be checked before it is used.

#### August 2014

3. `lib/grape/dsl/`: The words one writes an API with had all lived in one file. Each group of them gets its own.

#### March 2016

4. `grape`: Finding the right endpoint for an address was somebody else's work until now. Grape gets a router of its own.

#### October 2018

5. `lib/grape/api/instance.rb`: An API can be used more than once: the class one writes becomes a plan, and an instance is made of it wherever it is mounted.

#### April 2024

6. `grape`: Files no longer have to be asked for by name. Ruby finds each by the name of the class in it, which is also how this map finds its lines.

#### December 2026

7. `grape`: It is far from finished: 589 changes in this year alone.
