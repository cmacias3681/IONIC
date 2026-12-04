class AgendaPage extends HTMLElement {
  connectedCallback() {
    if (this.dataset.initialized) return;
    this.dataset.initialized = 'true';

    this.nombreApp = 'AGENDA';
    this.colorCabecera = '#6d28d9';

    this.tareas = [
      { id: 1, titulo: 'Preparar reunión', fecha: 'Hoy - 10:00', estado: 'Pendiente', icono: 'calendar-outline' },
      { id: 2, titulo: 'Estudiar Ionic', fecha: 'Hoy - 16:00', estado: 'En curso', icono: 'time-outline' },
      { id: 3, titulo: 'Comprar alimentos', fecha: 'Mañana - 18:00', estado: 'Pendiente', icono: 'cart-outline' },
      { id: 4, titulo: 'Repasar JavaScript', fecha: 'Mañana - 11:00', estado: 'Completada', icono: 'book-outline' },
      { id: 5, titulo: 'Salir a entrenar', fecha: 'Mañana - 19:30', estado: 'Pendiente', icono: 'fitness-outline' }
    ];

    this.render();
  }

  get pendientesCount() {
    return this.tareas.filter((t) => t.estado !== 'Completada').length;
  }

  get completadasCount() {
    return this.tareas.filter((t) => t.estado === 'Completada').length;
  }

  estiloBadge(estado) {
    if (estado === 'Completada') {
      return 'background: #dcfce7; color: #15803d;';
    }
    if (estado === 'En curso') {
      return 'background: #22c55e; color: #ffffff;';
    }
    return 'background: #facc15; color: #1e293b;';
  }

  render() {
    const itemsHtml = this.tareas
      .map(
        (t) => `
          <div class="item-tarea tarjeta-custom" data-id="${t.id}" style="
            padding: 14px 16px;
            margin-bottom: 12px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            cursor: pointer;
          ">
            <div style="display: flex; align-items: center; gap: 14px;">
              <ion-icon
                name="${t.icono}"
                style="font-size: 1.5rem; color: ${this.colorCabecera}; flex-shrink: 0;"
              ></ion-icon>
              <div>
                <div style="
                  font-weight: 600;
                  color: #0f172a;
                  ${t.estado === 'Completada' ? 'text-decoration: line-through; opacity: 0.65;' : ''}
                ">
                  ${t.titulo}
                </div>
                <div style="font-size: 0.85rem; color: #64748b; margin-top: 2px;">
                  ${t.fecha}
                </div>
              </div>
            </div>

            <span style="
              ${this.estiloBadge(t.estado)}
              font-size: 0.75rem;
              font-weight: 700;
              padding: 4px 9px;
              border-radius: 8px;
              white-space: nowrap;
            ">
              ${t.estado}
            </span>
          </div>
        `
      )
      .join('');

    this.innerHTML = `
      <ion-page class="ion-page">
        <ion-header>
          <ion-toolbar style="--background: ${this.colorCabecera}; --color: #ffffff;">
            <ion-title>${this.nombreApp}</ion-title>
            <ion-buttons slot="end">
              <ion-button id="btnAjustes" style="--color: #ffffff;">
                <ion-icon slot="icon-only" name="settings-outline"></ion-icon>
              </ion-button>
            </ion-buttons>
          </ion-toolbar>
        </ion-header>

        <ion-content>
          <div style="max-width: 680px; margin: 0 auto; padding: 24px 16px 36px 16px;">
            <h1 style="margin: 0; font-size: 1.5rem; font-weight: 700; color: #0f172a;">
              ¡Qué tal, Cristhian! Listo para avanzar hoy
            </h1>
            <p style="margin: 4px 0 20px 0; color: #64748b;">
              Revisa tus pendientes, marca completadas y añade nuevas metas.
            </p>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px; margin-bottom: 24px;">
              <div class="tarjeta-custom" style="padding: 18px 20px;">
                <div style="font-size: 0.9rem; color: #64748b;">Tareas pendientes</div>
                <div style="font-size: 2.2rem; font-weight: 700; color: ${this.colorCabecera}; line-height: 1.2; margin: 6px 0;">
                  ${this.pendientesCount}
                </div>
                <div style="font-size: 0.85rem; color: #64748b;">
                  Tienes ${this.pendientesCount} tareas por completar.
                </div>
              </div>

              <div class="tarjeta-custom" style="background: #f0fdf4; border-color: #bbf7d0; padding: 18px 20px;">
                <div style="font-size: 0.9rem; color: #166534;">Tareas completadas</div>
                <div style="font-size: 2.2rem; font-weight: 700; color: #15803d; line-height: 1.2; margin: 6px 0;">
                  ${this.completadasCount}
                </div>
                <div style="font-size: 0.85rem; color: #166534;">
                  Llevas ${this.completadasCount} tareas terminadas.
                </div>
              </div>
            </div>

            <h2 style="margin: 0 0 12px 0; font-size: 1.05rem; font-weight: 700; color: #0f172a;">
              Próximas tareas
            </h2>

            <div id="listaTareas">
              ${itemsHtml}
            </div>

            <div id="mensajeConfirmacion" style="
              display: none;
              background: #ecfdf5;
              border: 1px solid #6ee7b7;
              color: #065f46;
              border-radius: 12px;
              padding: 12px 16px;
              margin-top: 12px;
              margin-bottom: 14px;
              font-weight: 500;
            "></div>

            <div class="tarjeta-custom" style="
              padding: 14px 18px;
              display: flex;
              align-items: center;
              gap: 14px;
              margin-top: 16px;
              margin-bottom: 18px;
            ">
              <div style="
                width: 42px;
                height: 42px;
                border-radius: 50%;
                background: #ede9fe;
                color: ${this.colorCabecera};
                font-weight: 700;
                display: flex;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;
              ">
                CR
              </div>
              <div>
                <div style="font-weight: 600; color: #0f172a;">Cristhian</div>
                <div style="font-size: 0.85rem; color: #64748b;">Usuario de ${this.nombreApp}</div>
              </div>
            </div>

            <div style="display: flex; flex-direction: column; gap: 10px;">
              <ion-button
                id="btnConfirmar"
                expand="block"
                fill="outline"
                style="--border-color: ${this.colorCabecera}; --color: ${this.colorCabecera}; --border-radius: 12px; font-weight: 600;"
              >
                <ion-icon slot="start" name="checkmark-done-outline"></ion-icon>
                CONFIRMAR ESTADO DE TAREAS
              </ion-button>

              <ion-button
                id="btnNuevaTarea"
                expand="block"
                style="--background: ${this.colorCabecera}; --color: #ffffff; --border-radius: 12px; font-weight: 600;"
              >
                + NUEVA TAREA
              </ion-button>
            </div>
          </div>
        </ion-content>
      </ion-page>
    `;

    this.configurarEventos();
  }

  configurarEventos() {
    const btnConfirmar = this.querySelector('#btnConfirmar');
    const cajaConfirmacion = this.querySelector('#mensajeConfirmacion');
    if (btnConfirmar && cajaConfirmacion) {
      btnConfirmar.addEventListener('click', () => {
        cajaConfirmacion.style.display = 'block';
        cajaConfirmacion.textContent = `✔ Confirmado: tienes ${this.pendientesCount} tareas pendientes y ${this.completadasCount} completadas en ${this.nombreApp}.`;
      });
    }

    const btnNueva = this.querySelector('#btnNuevaTarea');
    if (btnNueva) {
      btnNueva.addEventListener('click', () => {
        const titulo = prompt('Nombre de la nueva tarea:');
        if (!titulo || !titulo.trim()) return;

        const fecha = prompt('Fecha y hora (ej. Hoy - 19:00):', 'Hoy - 19:00') || 'Hoy';

        this.tareas.push({
          id: Date.now(),
          titulo: titulo.trim(),
          fecha: fecha.trim(),
          estado: 'Pendiente',
          icono: 'calendar-outline'
        });

        this.render();
      });
    }

    this.querySelectorAll('.item-tarea').forEach((item) => {
      item.addEventListener('click', () => {
        const id = Number(item.dataset.id);
        const tarea = this.tareas.find((t) => t.id === id);
        if (!tarea) return;

        if (tarea.estado === 'Pendiente') {
          tarea.estado = 'En curso';
        } else if (tarea.estado === 'En curso') {
          tarea.estado = 'Completada';
        } else {
          tarea.estado = 'Pendiente';
        }

        this.render();
      });
    });
  }
}

customElements.define('agenda-page', AgendaPage);