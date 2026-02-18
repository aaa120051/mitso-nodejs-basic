import { Worker } from 'worker_threads';
import os from 'os';
import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const performCalculations = async () => {
    const cpuCount = os.cpus().length;
    const results = [];

    for (let i = 0; i < cpuCount; i++) {
        const workerPath = path.join(__dirname, 'worker.js');

        const worker = new Worker(workerPath);

        const numberToSend = 10 + i;

        const resultPromise = new Promise((resolve) => {
            worker.on('message', (msg) => resolve(msg));
            worker.on('error', () =>
                resolve({ status: 'error', data: null })
            );

            worker.postMessage(numberToSend);
        });

        results.push(resultPromise);
    }

    const finalResults = await Promise.all(results);
    console.log(finalResults);
};

await performCalculations();
