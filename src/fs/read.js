import { promises as fs } from "fs";
import path from "path";

const read = async () => {
  const filePath = path.join("files", "fileToRead.txt");

  try {
    // Проверяем, что файл существует
    await fs.access(filePath);

    // Читаем содержимое
    const content = await fs.readFile(filePath, "utf-8");

    // Выводим в консоль
    console.log(content);
  } catch {
    throw new Error("FS operation failed");
  }
};

await read();
