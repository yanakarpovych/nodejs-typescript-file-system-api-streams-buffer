import { Transform } from "node:stream";
import type { TransformCallback } from "node:stream";
import * as fs from "node:fs/promises";

class Encrypt extends Transform {
  _transform(
    chunk: Buffer,
    encoding: BufferEncoding,
    callback: TransformCallback,
  ): void {
    for (let i = 0; i < chunk.length; ++i) {
      chunk[i] = (chunk[i] + 1) % 256;
    }

    callback(null, chunk);
  }
}

(async () => {
  const readFileHandle = await fs.open("read.txt", "r");
  const writeFileHandle = await fs.open("write.txt", "w");

  const readStream = readFileHandle.createReadStream();
  const writeStream = writeFileHandle.createWriteStream();

  const encrypt = new Encrypt();

  readStream.pipe(encrypt).pipe(writeStream);
})();
