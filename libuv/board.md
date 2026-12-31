# Unofficial map of libuv

## Metadata
- Layer: 3

## Authored
### Purpose
How one small C library lets a program wait for many things at once, on Windows and on everything else.

### Notes
Written on December 31, 2026 from the project's own documents and from its changes in git. The project did not make this map and does not endorse it.

## Declared

### Things

#### `THE-LIBRARY`
- Kind: the-library
- Holds: `header`, `common`, `unix`, `win`, `freertos`

#### `AROUND-IT`
- Kind: around-it
- Holds: `tests`, `docs`, `workshop`

#### `header`
- Kind: library
- About: All that a program sees of the library.
- From: `include`

#### `common`
- Kind: library
- About: What is the same everywhere.
- From: `src`

#### `unix`
- Kind: library
- About: Linux, macOS and their relatives.
- From: `src/unix`

#### `win`
- Kind: library
- About: Windows.
- From: `src/win`

#### `freertos`
- Kind: library
- About: Very small computers, since October 2026.
- From: `src/rtos`

#### `tests`
- Kind: tests
- About: Every promise the library makes, tried on every system.
- From: `test`

#### `docs`
- Kind: docs
- About: The guide, with small programs one can build.
- From: `docs`

#### `workshop`
- Kind: tools
- About: How it is built on each system.
- From: `.`

### Connections
_No connections declared_

## Legend
- `docs` as cube
- `library` as cube
- `tests` as cube
- `tools` as cube
- `the-library` as green
- `around-it` as grey

## Layout
- `header` at 2.0, 2.0
- `common` at 6.2, 2.0
- `unix` at 2.0, 7.4
- `win` at 6.2, 7.4
- `freertos` at 10.4, 7.4
- `tests` at 17.0, 2.0
- `docs` at 21.2, 2.0
- `workshop` at 17.0, 7.4

## Stories

### What stands where

1. `header`: A program that uses libuv sees one file, uv.h, and it looks the same whatever computer it runs on.
2. `include/uv.h`: 341 of the 456 files here use it. It promises timers, files, sockets, processes, and one loop that waits for all of them.
3. `unix`: Behind the promise there are two halves. This one keeps it on Linux and macOS.
4. `win`: And this one on Windows, where nearly everything has to be done another way.
5. `src/unix/core.c`: `uv_run` is in here, the loop itself. It looks whether a timer is due, asks the system what has happened since, calls whoever waited for it, and goes round again.
6. `src/win/core.c`: The same loop in the other half. A program never learns which one it got.
7. `src/threadpool.c`: Reading a file cannot be waited for everywhere. So there are four threads that do such things, and tell the loop when they are done.
8. `freertos`: A third half, two months old: the same promises on chips with hardly any memory.

### How it came to be

#### March 2011

1. `workshop`: On March 23, 2011 somebody writes "start!". Node.js needs something that also runs on Windows, and there is nothing.

#### May 2011

2. `THE-LIBRARY`: It is called ol, then oio, and since May uv.

#### July 2011

3. `win`: One very long Windows file is cut into the parts that are still here.

#### August 2011

4. `unix`: The files for all other systems get a folder of their own as well.

#### November 2012

5. `unix`: Another library, libev, had run the loop on these systems. It goes, and libuv does it itself.

#### June 2014

6. `src/threadpool.c`: Both halves had threads of their own making. Now they share one file.

#### November 2014

7. `header`: Version 1.0. The promises in the header are to hold from here on.

#### October 2026

8. `freertos`: Very small computers join in.
