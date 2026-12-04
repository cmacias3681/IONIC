import {
  cargarTareas,
  obtenerTareas,
  obtenerTarea,
  actualizarTarea,
  eliminarTarea,
  obtenerCategoria,
  obtenerPrioridad
}

  from '../services/tareasService.js';
import { escaparHTML } from '../utils/html.js';
import { formatearFecha, estaVencida } from '../utils/fechas.js';
import { confirmar } from '../utils/alertas.js';

class TareasTab extends HTMLElement {
  constructor() {
    super();
    this.filtro = 'todas'; // todas | pendientes | completadas
    this.cargado = false;
  }

  refrescar() {
    if (this.cargado) this.actualizarVista();

  }

  connectedCallback() {
    this.router = document.querySelector('ion-router');

    // Fragmento clave a actualizar dentro de TareasTab.js (plantilla HTML y eventos)
    // Dentro de connectedCallback(), actualizamos la estructura de ion-content:

    this.innerHTML = `
  <ion-header>
    <ion-toolbar color="primary">
      <ion-buttons slot="start">
        <ion-menu-button></ion-menu-button>
      </ion-buttons>
      <ion-title>Mis tareas</ion-title>
    </ion-toolbar>
  </ion-header>

  <ion-content class="ion-padding">
    <!-- Componente Pull-to-Refresh -->
    <ion-refresher slot="fixed" id="refrescarDatos">
      <ion-refresher-content
        pulling-icon="chevron-down-circle-outline"
        pulling-text="Tira para actualizar..."
        refreshing-spinner="crescent"
        refreshing-text="Sincronizando...">
      </ion-refresher-content>
    </ion-refresher>

    <div class="bienvenida">
      <h1>¡Hola, Juan!</h1>
      <p>Tareas sincronizadas con servidor remotos.</p>
    </div>

    <ion-segment id="segmentoFiltro" value="todas">
      <ion-segment-button value="todas"><ion-label>Todas</ion-label></ion-segment-button>
      <ion-segment-button value="pendientes"><ion-label>Pendientes</ion-label>
      </ion-segment-button>
      <ion-segment-button value="completadas"><ion-label>Hechas</ion-label>
      </ion-segment-button>
    </ion-segment>

    <div id="cargando" class="cargando">
      <ion-spinner name="crescent"></ion-spinner>
      <p style="margin-left: 10px; color: #666;">Cargando desde API...</p>
    </div>

    <!-- Contenedor para errores de red -->
    <div id="errorRed" class="error-red" style="display: none; text-align: center; padding: 20px;">
      <p style="color: var(--ion-color-danger); font-weight: bold;">Error de conexión con el servidor.</p>
      <ion-button id="btnReintentar" size="small" fill="outline">Reintentar</ion-button>
    </div>

    <ion-list id="listaTareas" class="lista-tareas"></ion-list>

    <ion-button id="btnNuevaTarea" expand="block">
      <ion-icon slot="start" name="add"></ion-icon>
      Nueva tarea
    </ion-button>
  </ion-content>
`;

    this.configurarEventos();
    this.iniciar();
  }

  // ---------------------------------------------------
  // CARGA INICIAL
  // ---------------------------------------------------
  async iniciar() {
    this.mostrarCarga(true);
    try {
      await cargarTareas();
      this.actualizarVista();
      this.cargado = true;
    } catch (error) {
      console.error(error);
      this.querySelector('#listaTareas').innerHTML =
        '<p class="mensaje-vacio">No se han podido cargar las tareas.</p>';
    } finally {
      this.mostrarCarga(false);
    }
  }

  mostrarCarga(visible) {
    this.querySelector('#cargando').style.display = visible ? 'flex' : 'none';
  }

  // ---------------------------------------------------
  // EVENTOS
  // ---------------------------------------------------
  configurarEventos() {
 
    this.querySelector('#btnNuevaTarea').addEventListener('click', () => this.crearTarea());

    this.querySelector('#segmentoFiltro').addEventListener('ionChange', (evento) => {
      this.filtro = evento.detail.value;
      this.actualizarVista();
    });

    // Delegación de eventos: un único listener para toda la lista
    const lista = this.querySelector('#listaTareas');

    lista.addEventListener('click', (evento) => {
      const boton = evento.target.closest('[data-accion]');
      if (!boton) return;

      const id = Number(boton.dataset.id);
      if (boton.dataset.accion === 'detalle') this.router.push(`/tarea/${id}`);
      if (boton.dataset.accion === 'editar') this.editarTarea(id);
      if (boton.dataset.accion === 'eliminar') this.eliminarConConfirmacion(id);
    });

     lista.addEventListener('ionChange', async (evento) => {
      const casilla = evento.target.closest('ion-checkbox');
      if (!casilla) return;
      const tarea = obtenerTarea(Number(casilla.dataset.id));
      if (!tarea || tarea.completada === evento.detail.checked) return;

      // Ahora la actualización es asíncrona porque guarda en almacenamiento persistente
      await actualizarTarea(tarea.id, { completada: evento.detail.checked });
      this.actualizarVista();

    });

    // Evento para tirar y actualizar (Pull-to-Refresh)
    this.querySelector('#refrescarDatos').addEventListener('ionRefresh', async (evento) => {
      try {
        await cargarTareas();
        this.actualizarVista();
        mostrarToast('Tareas actualizadas correctamente', 'success', 1500);
      } catch (error) {
        mostrarToast('No se pudo actualizar. Comprueba tu conexión.', 'danger', 2500);
      } finally {
        evento.target.complete();
      }
    });

    // Botón de reintentar si falla la red
    const btnReintentar = this.querySelector('#btnReintentar');
    if (btnReintentar) {
      btnReintentar.addEventListener('click', () => this.iniciar());
    }
  }

  // ---------------------------------------------------
  // ACCIONES
  // ---------------------------------------------------
  crearTarea() {
    this.router.push('/Nueva');
  }

  editarTarea(id) {
    this.router.push(`/tarea/${id}/editar`);

  }

  async eliminarConConfirmacion(id) {
    const tarea = obtenerTarea(id);
    if (!tarea) return;
    const acepta = await confirmar('Eliminar tarea', `¿Quieres eliminar «${tarea.titulo}»?`, 'Eliminar');
    if (!acepta) return;
    eliminarTarea(id);
    this.actualizarVista();
  }

  // ---------------------------------------------------
  // RENDERIZADO
  // ---------------------------------------------------
  actualizarVista() {
    const lista = this.querySelector('#listaTareas');

    const visibles = obtenerTareas().filter((t) => {
      if (this.filtro === 'pendientes') return !t.completada;
      if (this.filtro === 'completadas') return t.completada;
      return true;
    });

    if (visibles.length === 0) {
      lista.innerHTML = '<p class="mensaje-vacio">No hay tareas para mostrar.</p>';
      return;
    }

    lista.innerHTML = visibles

      .map((t) => {
        const categoria = obtenerCategoria(t.categoria);
        const prioridad = obtenerPrioridad(t.prioridad);
        const vencida = !t.completada && estaVencida(t.fechaLimite);

        return `
      <ion-item>
        <ion-checkbox slot="start" data-id="${t.id}"
          aria-label="Completar ${escaparHTML(t.titulo)}"
          ${t.completada ? 'checked' : ''}>
        </ion-checkbox>

        <ion-icon slot="start" name="${categoria.icono}" color="primary"
          aria-hidden="true"></ion-icon>

        <ion-label class="etiqueta-tarea ${t.completada ? 'tarea-completada' : ''}"
          data-accion="detalle" data-id="${t.id}">
          <h2>${escaparHTML(t.titulo)}</h2>
          <p class="${vencida ? 'fecha-vencida' : ''}">
            ${escaparHTML(formatearFecha(t.fechaLimite))}${vencida ? ' · Vencida' : ''}
          </p>
        </ion-label>

        <ion-badge slot="end" color="${prioridad.color}">
          ${escaparHTML(prioridad.nombre)}
        </ion-badge>

        <ion-button slot="end" fill="clear" data-accion="editar"
          data-id="${t.id}" aria-label="Editar tarea">
          <ion-icon slot="icon-only" name="create-outline"></ion-icon>
        </ion-button>
        <ion-button slot="end" fill="clear" color="danger" data-accion="eliminar"
          data-id="${t.id}" aria-label="Eliminar tarea">
          <ion-icon slot="icon-only" name="trash-outline"></ion-icon>
        </ion-button>
      </ion-item>
    `;
      })
      .join('');

  }
}



customElements.define('tareas-tab', TareasTab);