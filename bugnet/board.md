# Unofficial map of BugNET

## Metadata
- Layer: 3

## Authored
### Purpose
A website in which a team keeps count of what is broken, as such things were built in the years of .NET Framework.

### Notes
Written on December 31, 2026 from the project's own documents and from its changes in git. The project did not make this map and does not endorse it. It is no longer worked on; the last change is from May 2019. Translations and a copied text editor are left out.

## Declared

### Things

#### `THE-WEB`
- Kind: the-web
- Holds: `somebody`, `a-mailbox`

#### `THE-SERVER`
- Kind: the-server
- Holds: `web`, `rules`, `mail-reader`, `data-access`, `sql-provider`, `lumisoft`

#### `THE-DATABASE`
- Kind: the-database
- Holds: `database`

#### `WHAT-ALL-USE`
- Kind: what-all-use
- Holds: `entities`, `common`

#### `AROUND-IT`
- Kind: around-it
- Holds: `subversion-hooks`, `mercurial-hook`, `models`, `workshop`

#### `somebody`
- Kind: person
- About: Whoever found something broken.

#### `a-mailbox`
- Kind: outside
- About: Bugs can be sent by mail as well.

#### `web`
- Kind: site
- About: The pages one sees.
- From: `src/BugNET_WAP`

#### `rules`
- Kind: code
- About: What may be done, and what happens then.
- From: `src/BugNET.BLL`

#### `mail-reader`
- Kind: program
- About: Looks into a mailbox and makes bugs of what is in it.
- From: `src/BugNET.MailboxReader`

#### `data-access`
- Kind: code
- About: Says what can be asked of a database, whichever it is.
- From: `src/BugNET.DAL`

#### `sql-provider`
- Kind: code
- About: Asks it of SQL Server.
- From: `src/Library/Providers/DataProviders/SqlDataProvider`

#### `lumisoft`
- Kind: copy
- About: Somebody else's library for mail.
- From: `src/LumiSoft.Net`

#### `database`
- Kind: database
- About: Tables, and the procedures that read and fill them.
- From: `src/BugNET.Database`

#### `entities`
- Kind: library
- About: What a bug is, a project, a user.
- From: `src/BugNET.Entities`

#### `common`
- Kind: library
- About: Words and settings everybody needs.
- From: `src/BugNET.Common`

#### `subversion-hooks`
- Kind: program
- About: A change in Subversion can close a bug.
- From: `src/BugNET.SubversionHooks`

#### `mercurial-hook`
- Kind: program
- About: The same for Mercurial.
- From: `src/BugNET.MercurialChangeGroupHook`

#### `models`
- Kind: code
- About: The beginning of another way to the database.
- From: `src/BugNET.Models`

#### `workshop`
- Kind: tools
- About: How it is built and tried.
- From: `.`

### Connections
- `somebody` to `web` over `HTTPS`
- `mail-reader` to `a-mailbox` over `POP3`
- `sql-provider` to `database` over `ADO.NET`

## Legend
- `code` as cube
- `copy` as cube
- `database` as drum
- `library` as cube
- `outside` as cube
- `person` as figure
- `program` as cube
- `site` as cube
- `tools` as cube
- `the-web` as violet
- `the-server` as orange
- `the-database` as blue
- `what-all-use` as green
- `around-it` as grey

## Layout
- `somebody` at 2.0, 2.0
- `a-mailbox` at 6.2, 2.0
- `web` at 2.0, 8.5
- `rules` at 6.2, 8.5
- `mail-reader` at 10.4, 8.5
- `data-access` at 2.0, 13.9
- `sql-provider` at 6.2, 13.9
- `lumisoft` at 10.4, 13.9
- `database` at 15.8, 8.5
- `entities` at 15.8, 2.0
- `common` at 20.0, 2.0
- `subversion-hooks` at 2.0, 20.0
- `mercurial-hook` at 6.2, 20.0
- `models` at 10.4, 20.0
- `workshop` at 14.6, 20.0

## Stories

### How a bug is written down

1. `src/BugNET_WAP/Issues/CreateIssue.aspx`: Somebody fills in this page: what is broken, how bad it is, who might mend it.
2. `src/BugNET_WAP/Issues/CreateIssue.aspx.cs`: Behind every such page stands a file that does what its buttons say. This one makes an issue of what was typed.
3. `src/BugNET.BLL/IssueManager.cs`: The page does not know how an issue is kept. It asks here. Here it is also seen to that those who want to hear of it get a mail.
4. `src/BugNET.DAL/DataProvider.cs`: Now somebody has to talk to a database, and this file says only what one can ask of one. That way another database could be put underneath.
5. `src/Library/Providers/DataProviders/SqlDataProvider/SqlDataProvider.cs`: Only one ever was. This is it, for SQL Server, and it calls a procedure in the database by its name.
6. `src/BugNET.Database/Stored Procedures/BugNet_Issue_CreateNewIssue.sql`: Here the bug becomes a line in a table. On the way it went through five languages and six folders, and one can follow it to the end.
7. `mail-reader`: A bug can come by mail too. It takes the same way from the rules onward.

### How it came to be

#### September 2011

1. `web`: BugNET is older than its history here, which begins on September 24, 2011 with everything at once.

#### August 2012

2. `web`: Version 1.0 on August 6, 2012.

#### September 2012

3. `lumisoft`: The library for mail moves in, to read mailboxes with.

#### August 2013

4. `database`: The database gets a project of its own, a file for every table and every procedure.

#### May 2014

5. `web`: The pages are drawn anew: 1,033 files.

#### May 2015

6. `models`: Somebody begins to do without the procedures. It is never finished.

#### May 2019

7. `web`: The last change. What stands here now still runs in some places.
