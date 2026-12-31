# Unofficial map of NVDA

## Metadata
- Layer: 3

## Authored
### Purpose
How a computer is read aloud to somebody who cannot see the screen.

### Notes
Written on December 31, 2026 from the project's own documents and from its changes in git. The project did not make this map and does not endorse it. The dictionaries and translations for some sixty languages, and the user guide, are left out.

## Declared

### Things

#### `WINDOWS`
- Kind: windows
- Holds: `other-programs`, `windows`

#### `NVDA`
- Kind: nvda
- Holds: `core`, `objects`, `app-modules`, `helper`, `speech`, `voices`, `braille`, `braille-displays`, `gui`, `uia`, `remote`, `magnifier`

#### `SOMEBODY`
- Kind: somebody
- Holds: `ears`, `fingers`

#### `AROUND-IT`
- Kind: around-it
- Holds: `tests`, `workshop`

#### `other-programs`
- Kind: outside
- About: The browser, the mail, the text one is writing.

#### `windows`
- Kind: outside
- About: Tells who asks what stands where on the screen.

#### `core`
- Kind: program
- About: Starts everything and keeps it going.
- From: `source`

#### `objects`
- Kind: code
- About: What NVDA knows of a button, a list, a page: one kind of object for each way Windows tells of them.
- From: `source/NVDAObjects`

#### `app-modules`
- Kind: code
- About: What has to be done otherwise in one program: Excel, Outlook, the file explorer and seventy more.
- From: `source/appModules`

#### `helper`
- Kind: library
- About: C++ that goes into other programs, because asking from outside would take too long.
- From: `nvdaHelper`

#### `speech`
- Kind: code
- About: Makes sentences of what was found.
- From: `source/speech`

#### `voices`
- Kind: code
- About: The voices that can say them.
- From: `source/synthDrivers`

#### `braille`
- Kind: code
- About: The same for fingers.
- From: `source/braille`

#### `braille-displays`
- Kind: code
- About: One file for each make of display.
- From: `source/brailleDisplayDrivers`

#### `gui`
- Kind: code
- About: Its settings and menus, which it reads aloud as well.
- From: `source/gui`

#### `uia`
- Kind: code
- About: The newer of the two ways in which Windows tells of a program.
- From: `source/UIAHandler`

#### `remote`
- Kind: code
- About: Helping somebody on another computer.
- From: `source/_remoteClient`

#### `magnifier`
- Kind: code
- About: For those who see a little.
- From: `source/_magnifier`

#### `ears`
- Kind: outside

#### `fingers`
- Kind: outside

#### `tests`
- Kind: tests
- From: `tests`

#### `workshop`
- Kind: tools
- About: How it is built, and what those who help are told.
- From: `.`

### Connections
- `other-programs` to `windows` over `what they draw`
- `windows` to `objects` over `UI Automation, IAccessible`
- `voices` to `ears` over `sound`
- `braille-displays` to `fingers` over `pins`

## Legend
- `code` as cube
- `library` as cube
- `outside` as cube
- `program` as cube
- `tests` as cube
- `tools` as cube
- `windows` as violet
- `nvda` as orange
- `somebody` as blue
- `around-it` as grey

## Layout
- `other-programs` at 2.0, 2.0
- `windows` at 6.2, 2.0
- `core` at 2.0, 8.5
- `objects` at 6.2, 8.5
- `app-modules` at 10.4, 8.5
- `helper` at 14.6, 8.5
- `speech` at 2.0, 13.9
- `voices` at 6.2, 13.9
- `braille` at 10.4, 13.9
- `braille-displays` at 14.6, 13.9
- `gui` at 2.0, 19.3
- `uia` at 6.2, 19.3
- `remote` at 10.4, 19.3
- `magnifier` at 14.6, 19.3
- `ears` at 19.0, 8.5
- `fingers` at 19.0, 13.9
- `tests` at 19.0, 2.0
- `workshop` at 23.2, 2.0

## Stories

### How a button is read aloud

1. `other-programs`: Somebody moves to the next button. Nothing on the screen helps them, since they do not see it.
2. `windows`: Every program can tell Windows what it shows: here is a button, it is called Send, it cannot be pressed yet. Two very different ways of telling have grown over the years.
3. `source/NVDAObjects/__init__.py`: NVDA makes an object of its own out of it. Whatever way it was told, the rest of NVDA asks this object for its name and what it is.
4. `app-modules`: Many programs tell it badly, or not at all. So there are 78 files, most of them for one program each, that know what it really means there.
5. `source/controlTypes/role.py`: A button, a link, a heading: every kind of thing has its word here, and 105 files use them.
6. `source/speech/speech.py`: "Send, button, unavailable." In which order that is said, and what is left out when one is in a hurry, is decided here.
7. `voices`: A voice says it at once. If it took a moment longer with every key one presses, nobody could work with it.
8. `braille`: And on a braille display it stands under one's fingers at the same time.
9. `source/logHandler.py`: Used by more files than any other, 257, and nobody ever hears of it: it writes down what went wrong.

### How it came to be

#### August 2006

1. `core`: NVDA begins in Australia in 2006. At the end of August its author writes it anew around the idea that everything on the screen is an object.

#### November 2006

2. `objects`: The objects get a folder, and web pages can be read like a text.

#### May 2007

3. `voices`: It gets a voice of its own, eSpeak, which comes along with it.

#### September 2008

4. `core`: First braille. The change says: "Not yet really useable, although much of the base architecture is done."

#### December 2008

5. `core`: Windows 7 is coming with a new way of telling what is on the screen, and NVDA learns it.

#### July 2019

6. `core`: The whole program goes over to Python 3.

#### June 2023

7. `gui`: Add-ons that others have written can be found and installed from within.

#### June 2024

8. `core`: Every line end in 757 files is made alike. Nothing one could hear has changed.

#### April 2025

9. `remote`: One can help somebody on another computer, and hear what they hear.

#### January 2026

10. `magnifier`: A magnifier, for those who still see a little.
