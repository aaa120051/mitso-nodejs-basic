import { promises as fs } from "fs";
import path from "path";

const remove = async () => {
  const filePath = path.join("files", "fileToRemove.txt");

  try {
    // Проверяем, что файл существует
    await fs.access(filePath);

    // Удаляем файл
    await fs.unlink(filePath);
  } catch {
    throw new Error("FS operation failed");
  }
};

await remove();
