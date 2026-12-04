// =====================================================
// SERVICIO DE TAREAS CON API REST (JSONPlaceholder)
// =====================================================
import { fechaRelativa } from '../utils/fechas.js';

const API_URL = 'https://jsonplaceholder.typicode.com/todos';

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
  CATEGORIAS.find((c) => c.valor === valor) ?? CATEGORIAS[3];

export const obtenerPrioridad = (valor) =>
  PRIORIDADES.find((p) => p.valor === valor) ?? PRIORIDADES[1];

let tareas = [];
let siguienteId = 1000; // ID seguro para elementos creados en local

// 1. CARGAR TAREAS DESDE LA API (GET)
export async function cargarTareas() {
  try {
    const respuesta = await fetch(`${API_URL}?_limit=6`);
    if (!respuesta.ok) {
      throw new Error(`Error HTTP: ${respuesta.status}`);
    }
    const datosRemotos = await respuesta.json();

    // Mapeamos los datos de la API al modelo de MiAgenda
    tareas = datosRemotos.map((item, index) => ({
      id: item.id,
      titulo: item.title,
      descripcion: `Tarea importada desde servidor externo (Ref: ${item.id})`,
      categoria: index % 2 === 0 ? 'trabajo' : 'estudios',
      prioridad: index === 0 ? 'alta' : 'media',
      fechaLimite: fechaRelativa(index, '12:00'),
      recordar: false,
      completada: item.completed
    }));

    return [...tareas];
  } catch (error) {
    console.error('Fallo de red al cargar tareas:', error);
    throw error; // Propagamos el error para que la interfaz lo muestre
  }
}

export function obtenerTareas() {
  return [...tareas];
}

export function obtenerTarea(id) {
  return tareas.find((t) => t.id === id);
}

// 2. AGREGAR TAREA (POST simulado o real)
export async function agregarTarea(datos) {
  const nuevaLocal = {
    descripcion: '',
    categoria: 'personal',
    prioridad: 'media',
    fechaLimite: fechaRelativa(1),
    recordar: false,
    ...datos,
    id: siguienteId++,
    completada: false
  };

  try {
    // Intentamos sincronizar con el servidor remoto
    const respuesta = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=UTF-8' },
      body: JSON.stringify({
        title: nuevaLocal.titulo,
        completed: nuevaLocal.completada,
        userId: 1
      })
    });

    if (respuesta.ok) {
      const servidorRespuesta = await respuesta.json();
      // Si el servidor devuelve un ID, podemos usarlo o mantener el nuestro seguro
      console.log('Servidor confirmó creación:', servidorRespuesta);
    }
  } catch (error) {
console.warn('No se pudo sincronizar el POST con el servidor, guardando en local:', error);
  }

  // En cualquier caso, actualizamos el array local para que la UI responda de inmediato
  tareas.push(nuevaLocal);
  return nuevaLocal;
}

// 3. ACTUALIZAR TAREA (PUT / PATCH)
export async function actualizarTarea(id, cambios) {
  tareas = tareas.map((t) => (t.id === id ? { ...t, ...cambios, id } : t));

  try {
    await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json; charset=UTF-8' },
      body: JSON.stringify(cambios)
    });
  } catch (error) {
    console.warn('Error al sincronizar actualización con el servidor:', error);
  }
}

// 4. ELIMINAR TAREA (DELETE)
export async function eliminarTarea(id) {
  tareas = tareas.filter((t) => t.id !== id);

  try {
    await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    });
  } catch (error) {
    console.warn('Error al sincronizar borrado con el servidor:', error);
  }
}

export function contarPendientes() {
  return tareas.filter((t) => !t.completada).length;
}

export function contarCompletadas() {
  return tareas.filter((t) => t.completada).length;
}

export function eliminarCompletadas() {
  tareas = tareas.filter((t) => !t.completada);
}