class HomePage extends HTMLElement {
  connectedCallback() {
    if (this.dataset.initialized) return;
    this.dataset.initialized = 'true';

    this.innerHTML = `
      <ion-page class="ion-page">
        <ion-header>
          <ion-toolbar style="--background: #1d4ed8; --color: #ffffff;">
            <ion-title>Mi primera app</ion-title>
          </ion-toolbar>
        </ion-header>

        <ion-content class="ion-padding">
          <h1>¡Hola, Ionic 9!</h1>
          <p id="mensajeBienvenida">Esta es mi pantalla de bienvenida</p>

          <ion-card>
            <ion-card-header>
              <ion-card-title>Datos del alumno</ion-card-title>
            </ion-card-header>
            <ion-card-content>
              <p>Nombre: Cristhian</p>
              <p>Curso: IONIC 9</p>
            </ion-card-content>
          </ion-card>

          <ion-button id="btnSaludar" expand="block" style="--background: #1d4ed8; --color: #ffffff;">
            SALUDAR
          </ion-button>

          <ion-button id="btnCambiarTexto" expand="block" style="--background: #16a34a; --color: #ffffff; margin-top: 8px;">
            CAMBIAR TEXTO
          </ion-button>

        </ion-content>
      </ion-page>
    `;

    this.configurarEventos();
  }

  configurarEventos() {
    const btnSaludar = this.querySelector('#btnSaludar');
    const btnCambiarTexto = this.querySelector('#btnCambiarTexto');
    const mensaje = this.querySelector('#mensajeBienvenida');

    let cambiado = false;

    if (btnSaludar) {
      btnSaludar.addEventListener('click', () => {
        alert('¡Bienvenido al mundo de Ionic!');
      });
    }

    if (btnCambiarTexto && mensaje) {
      btnCambiarTexto.addEventListener('click', () => {
        cambiado = !cambiado;
        mensaje.textContent = cambiado
          ? '¡Ya se programar en JavaScript!'
          : 'Esta es mi pantalla de bienvenida';
      });
    }
  }
}

customElements.define('home-page', HomePage);