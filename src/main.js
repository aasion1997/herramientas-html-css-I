// Recommended way, to include only the icons you need.
import { Utensils,createIcons } from 'lucide';

document.addEventListener("DOMContentLoaded", function () {

  const enlaces = document.querySelectorAll("nav a");

  enlaces.forEach(function (enlace) {
    enlace.addEventListener("click", function () {
      console.log("Has seleccionado: " + enlace.textContent);
    });
  });




createIcons({
  icons: {
   Utensils
  }
});

});


