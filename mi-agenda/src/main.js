import { initialize } from '@ionic/core/components';
import { defineCustomElements } from '@ionic/core/loader';

// Estilos base de Ionic
import '@ionic/core/css/core.css';
import '@ionic/core/css/normalize.css';
import '@ionic/core/css/structure.css';
import '@ionic/core/css/typography.css';
import '@ionic/core/css/padding.css';
import '@ionic/core/css/flex-utils.css';
import '@ionic/core/css/display.css';

// Estilos propios
import './styles/app.css';

// Registro de iconos
import { addIcons } from 'ionicons';
import {
  add,
  arrowBackOutline,
  calendarOutline,
  checkmarkCircleOutline,
  createOutline,
  settingsOutline,
  timeOutline,
  trashOutline
} from 'ionicons/icons';

// Páginas
import './pages/HomePage.js';
import './pages/AgendaPage.js';

// Inicialización y registro de componentes de Ionic
initialize();
defineCustomElements();

addIcons({
  add,
  arrowBackOutline,
  calendarOutline,
  checkmarkCircleOutline,
  createOutline,
  settingsOutline,
  timeOutline,
  trashOutline
});

// Función global de navegación
window.irA = function (ruta) {
  const router = document.querySelector('ion-router');
  if (router) {
    router.push(ruta);
  } else {
    window.location.hash = `#${ruta}`;
  }
};