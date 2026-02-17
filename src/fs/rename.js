import { promises as fs } from "fs";
import path from "path";

const rename = async () => {
  const oldPath = path.join("files", "wrongFilename.txt");
  const newPath = path.join("files", "properFilename.md");

  try {
    // Проверяем, что wrongFilename.txt существует
    await fs.access(oldPath);

    // Проверяем, что properFilename.md НЕ существует
    try {
      await fs.access(newPath);
      throw new Error("FS operation failed");
    } catch {
      // Если файла нет — это хорошо
    }

    // Переименовываем
    await fs.rename(oldPath, newPath);
  } catch {
    throw new Error("FS operation failed");
  }
};

await rename();
