# Unofficial map of Requests

## Metadata
- Layer: 3

## Authored
### Purpose
How a small Python library fetches a web page for you, and how it got its shape since 2011.

### Notes
Written on December 31, 2026 from the project's own documents and from its changes in git. The project did not make this map and does not endorse it. urllib3 and the server at the other end are not in this repository, so they stand as black boxes and their lines are drawn by hand.

## Declared

### Things

#### `YOUR-COMPUTER`
- Kind: your-computer
- Holds: `your-program`, `requests`, `urllib3`

#### `THE-WEB`
- Kind: the-web
- Holds: `a-web-server`

#### `AROUND-IT`
- Kind: around-it
- Holds: `tests`, `docs`, `workshop`

#### `your-program`
- Kind: outside
- About: The Python program that wants a page from the web.

#### `requests`
- Kind: library
- About: Everything one needs to ask a web server for something and to read what it says.
- From: `src/requests`

#### `urllib3`
- Kind: outside
- About: The library underneath that opens the connection. It has a repository of its own.

#### `a-web-server`
- Kind: outside
- About: Whoever answers.

#### `tests`
- Kind: tests
- About: A web server of its own answers the library here, so that nothing has to go out to the web.
- From: `tests`

#### `docs`
- Kind: docs
- About: What users read.
- From: `docs`

#### `workshop`
- Kind: tools
- About: How it is checked and published.
- From: `.`

### Connections
- `your-program` to `requests` over `requests.get()`
- `requests` to `urllib3`
- `urllib3` to `a-web-server` over `HTTP`

## Legend
- `docs` as cube
- `library` as cube
- `outside` as cube
- `tests` as cube
- `tools` as cube
- `your-computer` as orange
- `the-web` as violet
- `around-it` as grey

## Layout
- `your-program` at 2.0, 2.0
- `requests` at 6.2, 2.0
- `urllib3` at 2.0, 7.4
- `a-web-server` at 14.5, 2.0
- `tests` at 2.0, 15.0
- `docs` at 6.2, 15.0
- `workshop` at 10.4, 15.0

## Stories

### How a page is fetched

1. `your-program`: A program wants a page. It writes one line, `requests.get("https://...")`, and that is all it has to know.
2. `src/requests/api.py`: The line arrives here. There is a small function for each thing one can ask of a server: get, post, delete and so on. All of them pass the question on.
3. `src/requests/sessions.py`: This is where the work is done. A session remembers cookies and passwords from one question to the next, follows a page that has moved, and uses more of the other files than any file here.
4. `src/requests/models.py`: The question is written out as a server wants to read it. The answer that comes back becomes an object of its own, and this file knows how to read text and JSON out of it.
5. `src/requests/adapters.py`: The last file before the outside. It hands the finished question to urllib3 and turns what goes wrong there into errors with friendlier names.
6. `urllib3`: urllib3 opens the connection and speaks with the server. It is somebody else's project.
7. `src/requests/compat.py`: Fourteen files use this one. It hides how one version of Python differs from another, so nobody else has to think of it.

### How it came to be

#### February 2011

1. `workshop`: The first change, on February 13, 2011, is called "first commit". The next days bring a single file that can fetch a page.

#### May 2011

2. `requests`: In the middle of May the one file is cut into the parts that are still here: sessions, models, api.

#### October 2011

3. `requests`: urllib3 is copied in. The library now carries the libraries it needs inside itself, so that installing it is one step.

#### December 2012

4. `src/requests/adapters.py`: Version 1.0. How the connection is made moves into a file of its own, so that somebody can put another in its place.

#### May 2017

5. `requests`: What was copied in goes out again: 32,236 lines leave in one change, called "delete packages". From here on urllib3 is installed beside it.

#### April 2022

6. `requests`: A program now decides how the code is laid out, and touches nearly every file once.

#### August 2023

7. `requests`: The library moves into a folder called src. Nothing in it changes, but every file has a new address.
