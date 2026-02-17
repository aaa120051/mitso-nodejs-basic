import fs from "fs";
import path from "path";

const read = async () => {
  const filePath = path.join("files", "fileToRead.txt");

  // создаём поток чтения
  const stream = fs.createReadStream(filePath, { encoding: "utf-8" });

  // обрабатываем ошибки (например, если файла нет)
  stream.on("error", () => {
    throw new Error("FS operation failed");
  });

  // направляем поток прямо в stdout
  stream.pipe(process.stdout);
};

await read();
