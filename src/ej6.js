
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const LOG_DIR = path.join(__dirname, '../logs');
const LOG_FILE = path.join(LOG_DIR, 'app.log');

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

if (!fs.existsSync(LOG_DIR)) {
  fs.mkdirSync(LOG_DIR);
}

const logLine = `${nowTimestamp()} - Ejecución exitosa\n`;
fs.appendFileSync(LOG_FILE, logLine, 'utf8');
console.log('Registro agregado al log.');

function mostrarUltimasEjecuciones() {
  if (!fs.existsSync(LOG_FILE)) {
    console.log('No hay registros.');
    return;
  }
  const data = fs.readFileSync(LOG_FILE, 'utf8');
  const lineas = data.trim().split('\n');
  const ultimas5 = lineas.slice(-5);
  console.log('--- Últimas 5 ejecuciones ---');
  ultimas5.forEach(line => console.log(line));
  console.log('-----------------------------\n');
}

mostrarUltimasEjecuciones();
