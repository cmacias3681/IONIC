class HomePage extends HTMLElement {
  connectedCallback() {
    if (this.dataset.initialized) return;
    this.dataset.initialized = 'true';

    this.innerHTML = `
      <ion-page class="ion-page">
        <ion-header>
          <ion-toolbar style="--background: #1d4ed8; --color: #ffffff;">
            <ion-title>MiAgenda</ion-title>
          </ion-toolbar>
        </ion-header>

        <ion-content class="ion-padding">
          <h1>¡Hola, Cristhian!</h1>
          <p style="color: #6b7280; margin-top: 0;">
            Organiza tu día, revisa tus pendientes y gestiona tus tareas.
          </p>

          <ion-card>
            <ion-card-header>
              <ion-card-title>
                <ion-icon name="calendar-outline" style="vertical-align: middle; margin-right: 6px;"></ion-icon>
                Tu agenda diaria
              </ion-card-title>
            </ion-card-header>
            <ion-card-content>
              Accede a tu lista de tareas para añadir nuevas actividades, marcar avances o limpiar las que ya terminaste.
            </ion-card-content>
          </ion-card>

          <ion-button id="btnAbrirAgenda" expand="block" style="--background: #1d4ed8; --color: #ffffff; margin-top: 16px;">
            <ion-icon slot="start" name="calendar-outline"></ion-icon>
            IR A MI AGENDA
          </ion-button>
        </ion-content>
      </ion-page>
    `;

    const btnAbrir = this.querySelector('#btnAbrirAgenda');
    if (btnAbrir) {
      btnAbrir.addEventListener('click', () => {
        window.irA('/agenda');
      });
    }
  }
}

customElements.define('home-page', HomePage);