import { promises as fs } from "fs";
import path from "path";

const list = async () => {
  const dirPath = path.join("files");

  try {
    // Проверяем, что папка существует
    await fs.access(dirPath);

    // Читаем содержимое папки
    const files = await fs.readdir(dirPath);

    // Выводим в консоль
    console.log(files);
  } catch {
    throw new Error("FS operation failed");
  }
};

await list();
