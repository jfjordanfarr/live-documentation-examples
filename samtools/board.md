# Unofficial map of SAMtools, BCFtools and HTSlib

## Metadata
- Layer: 3

## Authored
### Purpose
Three C programs that read genomes, and the library that two of them were built around.

### Notes
Written on December 31, 2026 from the project's own documents and from its changes in git. The project did not make this map and does not endorse it. The three have a repository each. Here they stand side by side, each change on the day it was made. Their thousands of small sample files are left out.

## Declared

### Things

#### `THE-GENOME`
- Kind: the-genome
- Holds: `a-sequencer`

#### `PROGRAMS`
- Kind: programs
- Holds: `samtools`, `bcftools`, `samtools-tests`, `bcftools-tests`

#### `WHAT-BOTH-STAND-ON`
- Kind: what-both-stand-on
- Holds: `htslib`, `cram`, `htslib-tests`

#### `a-sequencer`
- Kind: outside
- About: A machine reads millions of short pieces of DNA, and other programs find out where in the genome each belongs.

#### `samtools`
- Kind: program
- About: Sorts, searches and sums up the pieces that were read.
- From: `samtools`

#### `bcftools`
- Kind: program
- About: Finds and compares the places where somebody's genome differs from the usual one.
- From: `bcftools`

#### `samtools-tests`
- Kind: tests
- From: `samtools/test`

#### `bcftools-tests`
- Kind: tests
- From: `bcftools/test`

#### `htslib`
- Kind: library
- About: Reads and writes all the file formats, packed or not, near or far away.
- From: `htslib`

#### `cram`
- Kind: library
- About: The format that packs a genome smallest.
- From: `htslib/cram`

#### `htslib-tests`
- Kind: tests
- From: `htslib/test`

### Connections
- `a-sequencer` to `samtools` over `SAM, BAM and CRAM files`

## Legend
- `library` as cube
- `outside` as cube
- `program` as cube
- `tests` as cube
- `the-genome` as violet
- `programs` as orange
- `what-both-stand-on` as green

## Layout
- `a-sequencer` at 2.0, 2.0
- `samtools` at 2.0, 9.0
- `bcftools` at 6.2, 9.0
- `samtools-tests` at 2.0, 14.4
- `bcftools-tests` at 6.2, 14.4
- `htslib` at 14.5, 9.0
- `cram` at 18.7, 9.0
- `htslib-tests` at 14.5, 14.4

## Stories

### How a genome is read

1. `a-sequencer`: A human genome has three billion letters. The machine reads it in short pieces, many times over, and what comes out is a very large file.
2. `samtools/bamtk.c`: Somebody types `samtools sort` or `samtools view`. This file knows every such word and calls the file that does it. It leads to 40 others.
3. `htslib/sam.c`: The file with the pieces is opened here. One piece is one line: which letters, where in the genome, how sure the machine was.
4. `htslib/hts.c`: Whether a file is packed, lies on this computer or on the other side of the world, is found out here, so that nobody else has to ask. 200 files use this one.
5. `cram`: A whole genome can fill a hundred gigabytes. CRAM writes down only where it differs from the usual genome, which saves a good part of that.
6. `samtools/bam_plcmd.c`: Now all pieces that cover one letter can be laid one under another. Where most of them say something else than the usual genome, this person differs there.
7. `bcftools/mcall.c`: Whether it is a real difference or a mistake of the machine is weighed here.
8. `bcftools/csq.c`: And here, what it means: does the difference change a protein or not?

### How it came to be

#### December 2008

1. `samtools`: SAMtools begins, or at least its history here does, on December 22, 2008.

#### April 2012

2. `htslib`: Its reading and writing is written anew as a library that other programs can use too.

#### July 2013

3. `bcftools`: What works on differences between genomes moves out of the library and becomes a program of its own.

#### October 2013

4. `samtools`: SAMtools goes over to the library, and throws its own old reading and writing away: 13,468 lines.

#### August 2014

5. `WHAT-BOTH-STAND-ON`: On August 15, 2014 all three bring out version 1.0 on the same day.

#### November 2016

6. `bcftools/csq.c`: What a difference means for a protein can be told, with 256 files in one change, most of them tests.

#### September 2019

7. `htslib`: The first formats could count no further than two billion letters in one chromosome. From now on the library can.

#### February 2022

8. `samtools/bam_consensus.c`: From all pieces together SAMtools can now write down the one genome they came from.
