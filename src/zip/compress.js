import fs from 'fs';
import path from 'path';
import zlib from 'zlib';

const compress = async () => {
    // Путь к исходному файлу
    const inputPath = path.join('files', 'fileToCompress.txt');

    // Путь к архиву
    const outputPath = path.join('files', 'archive.gz');

    // Создаём поток чтения файла
    const readStream = fs.createReadStream(inputPath);

    // Создаём поток записи архива
    const writeStream = fs.createWriteStream(outputPath);

    // Создаём поток gzip-сжатия
    const gzip = zlib.createGzip();

    // Если что-то пошло не так — ошибка
    readStream.on('error', () => { throw new Error('FS operation failed'); });
    writeStream.on('error', () => { throw new Error('FS operation failed'); });

    // Соединяем потоки:
    // файл → gzip → archive.gz
    readStream.pipe(gzip).pipe(writeStream);
};

await compress();
