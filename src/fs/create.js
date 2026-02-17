import { promises as fs } from "fs";
import path from "path";

const create = async () => {
  const filePath = path.join("files", "fresh.txt");

  try {
    // Проверяем, существует ли файл
    await fs.access(filePath);
    // Если доступ есть — файл существует → ошибка
    throw new Error("FS operation failed");
  } catch {
    // Если файла нет — создаём
    try {
      await fs.writeFile(filePath, "I am fresh and young", { flag: "wx" });
    } catch {
      throw new Error("FS operation failed");
    }
  }
};

await create();
