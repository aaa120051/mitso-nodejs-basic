import { createHash } from "crypto";
import { readFile } from "fs/promises";
import path from "path";

const calcHash = async () => {
  const filePath = path.join("files", "fileToCalculateHashFor.txt");

  try {
    // читаем файл
    const data = await readFile(filePath);

    // создаём SHA256-хэш
    const hash = createHash("sha256").update(data).digest("hex");

    // выводим в консоль
    console.log(hash);
  } catch {
    throw new Error("FS operation failed");
  }
};

await calcHash();
