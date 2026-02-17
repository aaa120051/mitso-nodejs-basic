import fs from "fs";
import path from "path";

const write = async () => {
  const filePath = path.join("files", "fileToWrite.txt");

  // создаём поток записи
  const stream = fs.createWriteStream(filePath, { encoding: "utf-8" });

  // обработка ошибок
  stream.on("error", () => {
    throw new Error("FS operation failed");
  });

  // направляем stdin → файл
  process.stdin.pipe(stream);

  //После запуска программы Введите слово и нажмите ctrl + c
};

await write();
