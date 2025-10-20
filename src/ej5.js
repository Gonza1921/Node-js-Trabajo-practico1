import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const args = process.argv.slice(2);
if (args.length < 2) {
  console.log('Uso: node copiarArchivo.js <archivo_origen> <archivo_destino>');
  process.exit(1);
}

const [archivoOrigen, archivoDestino] = args;
const rutaOrigen = path.join(__dirname, archivoOrigen);
const rutaDestino = path.join(__dirname, archivoDestino);

if (!fs.existsSync(rutaOrigen)) {
  console.log(`El archivo de origen "${archivoOrigen}" no existe.`);
  process.exit(1);
}

const contenido = fs.readFileSync(rutaOrigen, 'utf8');
fs.writeFileSync(rutaDestino, contenido, 'utf8');

console.log(`Contenido de "${archivoOrigen}" copiado a "${archivoDestino}" exitosamente.`);
