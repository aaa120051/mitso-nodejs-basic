import fs from 'fs';
import path from 'path';
import zlib from 'zlib';

const decompress = async () => {
    // Путь к архиву
    const inputPath = path.join('files', 'archive.gz');

    // Путь к восстановленному файлу
    const outputPath = path.join('files', 'fileToCompress.txt');

    // Поток чтения архива
    const readStream = fs.createReadStream(inputPath);

    // Поток записи восстановленного файла
    const writeStream = fs.createWriteStream(outputPath);

    // Поток распаковки
    const unzip = zlib.createUnzip();

    readStream.on('error', () => { throw new Error('FS operation failed'); });
    writeStream.on('error', () => { throw new Error('FS operation failed'); });

    // Соединяем:
    // archive.gz → unzip → fileToCompress.txt
    readStream.pipe(unzip).pipe(writeStream);
};

await decompress();
