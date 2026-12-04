import { fechaRelativa } from '../utils/fechas.js';
import { guardarDatos, obtenerDatos, eliminarDatos } from './storageService.js';

const CLAVE_TAREAS = 'miagenda_tareas_v1';
const CLAVE_SIGUIENTE_ID = 'miagenda_siguiente_id_v1';

// =====================================================
// CATÁLOGOS
// =====================================================
export const CATEGORIAS = [
  { valor: 'trabajo', nombre: 'Trabajo', icono: 'briefcase-outline' },
  { valor: 'estudios', nombre: 'Estudios', icono: 'school-outline' },
  { valor: 'compras', nombre: 'Compras', icono: 'cart-outline' },
  { valor: 'personal', nombre: 'Personal', icono: 'person-outline' }
];

export const PRIORIDADES = [
  { valor: 'alta', nombre: 'Alta', color: 'danger' },
  { valor: 'media', nombre: 'Media', color: 'warning' },
  { valor: 'baja', nombre: 'Baja', color: 'success' }
];

export const obtenerCategoria = (valor) =>
  CATEGORIAS.find((c) => c.valor === valor) ?? CATEGORIAS[CATEGORIAS.length - 1];

export const obtenerPrioridad = (valor) =>
  PRIORIDADES.find((p) => p.valor === valor) ?? PRIORIDADES[1];

// =====================================================
// ESTADO EN MEMORIA Y PERSISTENCIA
// =====================================================
let tareas = [];
let siguienteId = 1;
let yaCargadas = false;

// Tareas iniciales de demostración
const TAREAS_SEMILLA = [
  {
    id: 1,
    titulo: 'Preparar reunión',
    descripcion: 'Revisar la agenda y preparar las diapositivas.',
    categoria: 'trabajo',
    prioridad: 'alta',
    fechaLimite: fechaRelativa(0, '10:00'),
    recordar: true,
    completada: false
  },
  {
    id: 2,
    titulo: 'Estudiar Ionic 9',
    descripcion: 'Repasar el Tema 7 sobre almacenamiento persistente.',
    categoria: 'estudios',
    prioridad: 'media',
    fechaLimite: fechaRelativa(0, '16:00'),
    recordar: false,
    completada: false
  },
  {
    id: 3,
    titulo: 'Comprar alimentos',
    descripcion: 'Comprar fruta, leche y pan.',
    categoria: 'compras',
    prioridad: 'baja',
    fechaLimite: fechaRelativa(1, '18:00'),
    recordar: false,
    completada: true
  }
];

// Función auxiliar interna para sincronizar el estado actual con Preferences
async function persistirEstado() {
  await guardarDatos(CLAVE_TAREAS, tareas);
  await guardarDatos(CLAVE_SIGUIENTE_ID, siguienteId);
}

// Carga las tareas desde el almacenamiento persistente
export async function cargarTareas() {
  if (yaCargadas) return [...tareas];

  const tareasGuardadas = await obtenerDatos(CLAVE_TAREAS, null);
  const idGuardado = await obtenerDatos(CLAVE_SIGUIENTE_ID, null);

  if (tareasGuardadas === null) {
    // Primera ejecución de la aplicación: usar semillas
    tareas = [...TAREAS_SEMILLA];
    siguienteId = 4;
    await persistirEstado();
  } else {
    tareas = tareasGuardadas;
    siguienteId = idGuardado ?? (tareas.length > 0 ? Math.max(...tareas.map(t => t.id)) + 1 : 1);
  }

  yaCargadas = true;
  return [...tareas];
}

export function obtenerTareas() {
  return [...tareas];
}

export function obtenerTarea(id) {
  return tareas.find((t) => t.id === id);
}

export async function agregarTarea(datos) {
  const nueva = {
    descripcion: '',
    categoria: 'personal',
    prioridad: 'media',
    fechaLimite: fechaRelativa(1),
    recordar: false,
    ...datos,
    id: siguienteId++,
    completada: false
  };

  tareas.push(nueva);
  await persistirEstado();
  return nueva;
}

export async function actualizarTarea(id, cambios) {
  tareas = tareas.map((t) => (t.id === id ? { ...t, ...cambios, id } : t));
  await persistirEstado();
}

export async function eliminarTarea(id) {
  tareas = tareas.filter((t) => t.id !== id);
  await persistirEstado();
}

export function contarPendientes() {
  return tareas.filter((t) => !t.completada).length;
}

export function contarCompletadas() {
  return tareas.filter((t) => t.completada).length;
}

export async function eliminarCompletadas() {
  tareas = tareas.filter((t) => !t.completada);
  await persistirEstado();
}

// Restaura los datos iniciales
export async function resetearDatosDeFabrica() {
  await eliminarDatos(CLAVE_TAREAS);
  await eliminarDatos(CLAVE_SIGUIENTE_ID);
  yaCargadas = false;
  await cargarTareas();
}