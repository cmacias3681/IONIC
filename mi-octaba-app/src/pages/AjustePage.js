import {
  contarCompletadas,
  eliminarCompletadas,
  resetearDatosDeFabrica
} from '../services/tareasService.js';
import { confirmar, mostrarToast } from '../utils/alertas.js';

class AjustesPage extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <ion-header>
        <ion-toolbar color="primary">
          <ion-buttons slot="start">
            <ion-menu-button></ion-menu-button>
          </ion-buttons>
          <ion-title>Ajustes</ion-title>
        </ion-toolbar>
      </ion-header>
      <ion-content class="ion-padding">
        <ion-list>
          <ion-list-header>
            <ion-label>Gestión de Datos</ion-label>
          </ion-list-header>
          <ion-item lines="none">
            <ion-icon slot="start" name="checkmark-circle-outline"></ion-icon>
            <ion-label>
              <h2>Tareas completadas</h2>
              <p id="textoCompletadas"></p>
            </ion-label>
          </ion-item>
        </ion-list>

        <ion-button id="btnBorrar" expand="block" fill="outline" color="danger">
          <ion-icon slot="start" name="trash-outline"></ion-icon>
          Borrar tareas completadas
        </ion-button>

        <ion-button id="btnReset" expand="block" fill="clear" color="warning" class="ion-margin-top">
          <ion-icon slot="start" name="refresh-outline"></ion-icon>
          Restaurar datos de fábrica
        </ion-button>

        <ion-card class="ion-margin-top">
          <ion-card-content class="ion-text-center">
            MiAgenda · versión 1.0 · Curso de Ionic 9
          </ion-card-content>
        </ion-card>
      </ion-content>
    `;

    this.querySelector('#btnBorrar').addEventListener('click', () => this.borrarCompletadas());
    this.querySelector('#btnReset').addEventListener('click', () => this.restaurarFabrica());
    this.actualizarVista();
  }

  actualizarVista() {
    const n = contarCompletadas();
    this.querySelector('#textoCompletadas').textContent =
      n === 1 ? '1 tarea completada' : `${n} tareas completadas`;
    this.querySelector('#btnBorrar').disabled = n === 0;
  }

  async borrarCompletadas() {
    const n = contarCompletadas();
    const acepta = await confirmar(
      'Borrar tareas completadas',
      `Se eliminarán ${n} ${n === 1 ? 'tarea' : 'tareas'}. ¿Quieres continuar?`,
      'Borrar'
    );
    if (!acepta) return;

    await eliminarCompletadas();
    await mostrarToast('Tareas completadas eliminadas', 'success');
    this.actualizarVista();
  }

  async restaurarFabrica() {
    const acepta = await confirmar(
      'Restaurar datos',
      'Se borrarán todos tus cambios y se volverán a cargar las tareas iniciales. ¿Deseas continuar?',
      'Restaurar'
    );
    if (!acepta) return;

    await resetearDatosDeFabrica();
    await mostrarToast('Datos restaurados de fábrica', 'warning');
    this.actualizarVista();
  }
}

customElements.define('ajustes-page', AjustesPage);