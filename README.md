# File Encoder Decoder

A lightweight file encoding and decoding application built with
Node.js and TypeScript. The application uses transform streams
to process file contents in chunks without loading the entire
file into memory.

## Features

- File encoding
- File decoding
- Byte-level data transformation
- Stream-based file processing
- Memory-efficient handling of large files
- Reversible encoding algorithm

## Technologies

- Node.js
- TypeScript
- File System API (fs/promises)
- Readable Streams
- Writable Streams
- Transform Streams
- Buffer
- TSX

## Getting Started

Install dependencies:

```bash
npm install
```

Encode a file:

```bash
npm run encode
```

Decode a file:

```bash
npm run decode
```

Check TypeScript types:

```bash
npm run typecheck
```

Build the project:

```bash
npm run build
```

Run the compiled application:

```bash
npm run start:encode
npm run start:decode
```

## Usage

1. Place the original content in `read.txt`.
2. Run `npm run encode` to generate `write.txt`.
3. Run `npm run decode` to generate `decrypted.txt`.
4. Compare the decoded file with the original file.

Existing output files are overwritten on each run.

## How It Works

The encoding process increments each byte by one using
modulo 256 arithmetic. The decoding process reverses
this transformation.

Files are processed using readable, writable, and transform
streams connected through the pipe() method.
