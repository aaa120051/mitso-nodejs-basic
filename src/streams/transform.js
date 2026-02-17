import { Transform } from "stream";

const transform = async () => {
  // Поток, который переворачивает текст
  const reverseStream = new Transform({
    transform(chunk, encoding, callback) {
      const reversed = chunk.toString().split("").reverse().join("");

      // Закрываем stdin, чтобы ввод не продолжался
      process.stdin.pause();

      callback(null, reversed);
    },
  });

  // stdin → Transform → stdout
  process.stdin.pipe(reverseStream).pipe(process.stdout);
};

await transform();
