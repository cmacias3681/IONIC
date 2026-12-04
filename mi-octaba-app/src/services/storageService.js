import { Preferences } from '@capacitor/preferences';

// =====================================================
// SERVICIO DE ALMACENAMIENTO (Abstracción de Datos)
// =====================================================

/**
 * Guarda un objeto o valor bajo una clave especificada.
 * @param {string} clave
 * @param {any} valor
 */
export async function guardarDatos(clave, valor) {
  try {
    const textoJSON = JSON.stringify(valor);
    await Preferences.set({
      key: clave,
      value: textoJSON
    });
  } catch (error) {
    console.error(`Error al guardar la clave "${clave}" en Preferences:`, error);
    throw error;
  }
}

/**
 * Recupera y parsea un objeto o valor según su clave.
 * @param {string} clave
 * @param {any} valorPorDefecto
 * @returns {Promise<any>}
 */
export async function obtenerDatos(clave, valorPorDefecto = null) {
  try {
    const { value } = await Preferences.get({ key: clave });
    if (value === null || value === undefined) {
      return valorPorDefecto;
    }
    return JSON.parse(value);
  } catch (error) {
    console.error(`Error al leer la clave "${clave}" de Preferences:`, error);
    return valorPorDefecto;
  }
}

/**
 * Elimina un registro por su clave.
 * @param {string} clave
 */
export async function eliminarDatos(clave) {
  try {
    await Preferences.remove({ key: clave });
  } catch (error) {
    console.error(`Error al borrar la clave "${clave}" en Preferences:`, error);
  }
}

/**
 * Borra todo el almacenamiento local de la aplicación.
 */
export async function limpiarTodoElAlmacenamiento() {
  try {
    await Preferences.clear();
  } catch (error) {
    console.error('Error al limpiar Preferences:', error);
  }
}
