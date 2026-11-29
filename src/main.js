
import { Utensils, createIcons } from 'lucide';

document.addEventListener('DOMContentLoaded', () => {

  // Inicialización de los iconos de Lucide.
  createIcons({
    icons: {
      Utensils
    },
    attrs: {
      'aria-hidden': 'true',
      focusable: 'false'
    }
  });

});

