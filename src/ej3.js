import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const CONTACTS_FILE = path.join(__dirname, '../contactos.json');

export function mostrarContactos() {
  const data = fs.readFileSync(CONTACTS_FILE, 'utf8');
  const contactos = JSON.parse(data);
  console.log('--- Lista de contactos ---');
  contactos.forEach(c => {
    console.log(`Nombre: ${c.nombre}, Tel: ${c.telefono}, Email: ${c.email}`);
  });
  console.log('--------------------------\n');
}

export function agregarContacto(nombre, telefono, email) {
  const data = fs.readFileSync(CONTACTS_FILE, 'utf8');
  const contactos = JSON.parse(data);
  contactos.push({ nombre, telefono, email });
  fs.writeFileSync(CONTACTS_FILE, JSON.stringify(contactos, null, 2), 'utf8');
  console.log(`Contacto "${nombre}" agregado.\n`);
}

export function eliminarContacto(nombre) {
  const data = fs.readFileSync(CONTACTS_FILE, 'utf8');
  let contactos = JSON.parse(data);
  const inicialCount = contactos.length;
  contactos = contactos.filter(c => c.nombre !== nombre);
  fs.writeFileSync(CONTACTS_FILE, JSON.stringify(contactos, null, 2), 'utf8');
  if (contactos.length < inicialCount) {
    console.log(`Contacto "${nombre}" eliminado.\n`);
  } else {
    console.log(`No se encontró el contacto "${nombre}".\n`);
  }
}

// Código de prueba
agregarContacto('Carlos López', '987-654-3210', 'carlos@example.com');
mostrarContactos();
eliminarContacto('Juan Pérez');
mostrarContactos();
