import { promises as fs } from "fs";
import path from "path";

const copy = async () => {
  const src = path.join("files");
  const dest = path.join("files_copy");
  
  try {
    // Проверяем, что исходная папка существует
    await fs.access(src);
    // Проверяем, что папка назначения НЕ существует
    try {
      await fs.access(dest);
      // Если существует — ошибка
      throw new Error("FS operation failed");
    } catch {
      // Если ошибка — это нормально, значит папки нет
    }
    // Создаём папку назначения
    await fs.mkdir(dest);
    // Копируем содержимое
    await copyDir(src, dest);
  } catch {
    throw new Error("FS operation failed");
  }
};

// Рекурсивная функция копирования
const copyDir = async (src, dest) => {
  const items = await fs.readdir(src, { withFileTypes: true });

  for (const item of items) {
    const srcPath = path.join(src, item.name);
    const destPath = path.join(dest, item.name);

    if (item.isDirectory()) {
      await fs.mkdir(destPath);
      await copyDir(srcPath, destPath);
    } else {
      await fs.copyFile(srcPath, destPath);
    }
  }
};

await copy();
