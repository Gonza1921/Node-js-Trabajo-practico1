import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const args = process.argv.slice(2);
if (args.length < 2) {
  console.log('Uso: node contadorPalabras.js <archivo> <palabra>');
  process.exit(1);
}

const [archivoNombre, palabraBuscada] = args;
const archivoPath = path.join(__dirname, archivoNombre);

if (!fs.existsSync(archivoPath)) {
  console.log(`El archivo "${archivoNombre}" no existe.`);
  process.exit(1);
}

const contenido = fs.readFileSync(archivoPath, 'utf8');
const regex = new RegExp(`\\b${palabraBuscada}\\b`, 'gi'); 
const coincidencias = contenido.match(regex);
const cantidad = coincidencias ? coincidencias.length : 0;

console.log(`La palabra "${palabraBuscada}" aparece ${cantidad} veces en el archivo "${archivoNombre}".`);
