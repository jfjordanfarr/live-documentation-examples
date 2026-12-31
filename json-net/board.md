# Unofficial map of Json.NET

## Metadata
- Layer: 3

## Authored
### Purpose
How a C# object becomes text and text becomes an object again, and nineteen years of making that quicker.

### Notes
Written on December 31, 2026 from the project's own documents and from its changes in git. The project did not make this map and does not endorse it. The library is built for many versions of .NET at once. Where the code differs between them, this map reads the newest.

## Declared

### Things

#### `THE-LIBRARY`
- Kind: the-library
- Holds: `json`, `serialization`, `linq`, `converters`, `schema`, `utilities`

#### `AROUND-IT`
- Kind: around-it
- Holds: `tests`, `docs`, `workshop`

#### `json`
- Kind: library
- About: The way in, and the reading and writing of JSON itself.
- From: `Src/Newtonsoft.Json`

#### `serialization`
- Kind: library
- About: Finds out what a class is made of, and carries it over and back.
- From: `Src/Newtonsoft.Json/Serialization`

#### `linq`
- Kind: library
- About: JSON as a tree one can walk about in, for when there is no class for it.
- From: `Src/Newtonsoft.Json/Linq`

#### `converters`
- Kind: library
- About: For the types that want to be written in a way of their own: dates, sets, XML.
- From: `Src/Newtonsoft.Json/Converters`

#### `schema`
- Kind: library
- About: Describes what JSON should look like.
- From: `Src/Newtonsoft.Json/Schema`

#### `utilities`
- Kind: library
- About: Small helpers, most of them for older versions of .NET.
- From: `Src/Newtonsoft.Json/Utilities`

#### `tests`
- Kind: tests
- About: 742 files. Many begin with a bug that somebody reported.
- From: `Src/Newtonsoft.Json.Tests`

#### `docs`
- Kind: docs
- About: What users read, with examples that are run.
- From: `Doc`

#### `workshop`
- Kind: tools
- About: How it is built and published.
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
- `json` at 2.0, 2.0
- `serialization` at 6.2, 2.0
- `linq` at 10.4, 2.0
- `converters` at 2.0, 7.4
- `schema` at 6.2, 7.4
- `utilities` at 10.4, 7.4
- `tests` at 17.0, 2.0
- `docs` at 21.2, 2.0
- `workshop` at 17.0, 7.4

## Stories

### How an object becomes text

1. `Src/Newtonsoft.Json/JsonConvert.cs`: `JsonConvert.SerializeObject(order)` is what nearly everybody writes. 206 files here use this one, most of them tests.
2. `Src/Newtonsoft.Json/JsonSerializer.cs`: It makes a serializer with one's settings: how dates look, whether empty things are written, what to do when something points back at itself.
3. `Src/Newtonsoft.Json/Serialization/JsonSerializerInternalWriter.cs`: This one goes through the object, field by field, into every object inside it.
4. `Src/Newtonsoft.Json/Serialization/DefaultContractResolver.cs`: But which fields are there, and what are they called? Here a class is looked at once and what was found is kept, since looking is slow. No file here leans on more others: 64.
5. `Src/Newtonsoft.Json/JsonTextWriter.cs`: And here the brackets and the commas are put down.
6. `Src/Newtonsoft.Json/Serialization/JsonSerializerInternalReader.cs`: The way back is harder, because text can be anything. This file reads it, makes the object and fills it in.
7. `Src/Newtonsoft.Json/Linq/JObject.cs`: If there is no class for it one gets a tree instead, and can ask it for things by name.

### How it came to be

#### September 2007

1. `json`: The first files, on September 8, 2007.

#### February 2008

2. `linq`: Version 2 is on its way, and with it JSON as a tree.

#### January 2009

3. `schema`: Now it can also be said what JSON has to look like.

#### July 2009

4. `Src/Newtonsoft.Json/Serialization/DefaultContractResolver.cs`: What a class looks like as JSON was decided in many places. From now on one file decides, and it can be replaced.

#### January 2013

5. `docs`: The examples in the documents become code that is built, so that none of them can go wrong unnoticed.

#### January 2017

6. `json`: Reading and writing without standing still while a slow network delivers. Each of the large files gets a second one beside it, ending in Async.

#### July 2019

7. `json`: C# learns to say whether something may be missing, and the whole library says it.
