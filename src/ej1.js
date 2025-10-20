// index.js (ESM)
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const LOG_FILE = path.join(__dirname, 'log.txt');

function nowTimestamp() {
  const d = new Date();
  const YYYY = d.getFullYear();
  const MM = String(d.getMonth() + 1).padStart(2, '0');
  const DD = String(d.getDate()).padStart(2, '0');
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  const ss = String(d.getSeconds()).padStart(2, '0');
  return `[${YYYY}-${MM}-${DD} ${hh}:${mm}:${ss}]`;
}

function appendSync(line) {
  const entry = `${nowTimestamp()} - ${line}\n`;
  fs.appendFileSync(LOG_FILE, entry, 'utf8');
  console.log(entry.trim());
}

async function main() {
  appendSync('Inicio del programa');

  const taskMs = 5000;
  const intervalMs = 1000;
  let elapsed = 0;

  appendSync('Ejecutando tarea...');
  const interval = setInterval(() => {
    elapsed += intervalMs;
    if (elapsed < taskMs) {
      appendSync('Ejecutando tarea...');
    }
  }, intervalMs);

  await new Promise(resolve => setTimeout(resolve, taskMs));

  clearInterval(interval);
  appendSync('Tarea completada');
}

main().catch(err => {
  console.error('Error:', err);
});

