import { spawn } from 'child_process';
import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const spawnChildProcess = async (args) => {
    // Абсолютный путь к script.js в папке files
    const scriptPath = path.join(__dirname, 'files', 'script.js');

    const child = spawn('node', [scriptPath, ...args], {
        stdio: ['pipe', 'pipe', 'inherit'] // stdin, stdout, stderr
    });

    // stdin родителя → stdin ребёнка
    process.stdin.pipe(child.stdin);

    // stdout ребёнка → stdout родителя
    child.stdout.pipe(process.stdout);

};

// Put your arguments in function call to test this functionality
spawnChildProcess(['hello', 'world']);
