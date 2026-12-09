import { Transform } from "node:stream";
import type { TransformCallback } from "node:stream";
import * as fs from "node:fs/promises";

class Decrypt extends Transform {
  _transform(
    chunk: Buffer,
    encoding: BufferEncoding,
    callback: TransformCallback,
  ): void {
    for (let i = 0; i < chunk.length; ++i) {
      chunk[i] = (chunk[i] + 255) % 256;
    }

    callback(null, chunk);
  }
}

(async () => {
  const readFileHandle = await fs.open("write.txt", "r");
  const writeFileHandle = await fs.open("decrypted.txt", "w");

  const readStream = readFileHandle.createReadStream();
  const writeStream = writeFileHandle.createWriteStream();

  const decrypt = new Decrypt();

  readStream.pipe(decrypt).pipe(writeStream);
})();
