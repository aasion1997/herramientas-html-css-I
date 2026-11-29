
const fs = require('fs');
const path = require('path');

const raiz = path.join(__dirname, '..');

const paginas = [
  'index.html',
  'categoria/index.html',
  'det1/index.html',
  'det2/index.html'
];

const sizesGrande =
  '(max-width: 700px) 90vw, ' +
  '(max-width: 900px) calc(45vw - 15px), ' +
  '(max-width: 1222px) calc(45vw - 25px), 525px';

const sizesGastronomia =
  '(max-width: 700px) 90vw, ' +
  '(max-width: 900px) calc(45vw - 15px), ' +
  '(max-width: 1222px) calc(45vw - 22.5px), 527.5px';

const sizesPortada =
  '(max-width: 700px) calc(90vw - 42px), ' +
  '(max-width: 900px) calc(45vw - 54.5px), ' +
  '(max-width: 1222px) calc(30vw - 58.7px), 308px';

const sizesRecetario =
  '(max-width: 700px) calc(90vw - 2px), ' +
  '(max-width: 900px) calc(45vw - 14.5px), ' +
  '(max-width: 1222px) calc(30vw - 18.7px), 348px';

const sizesGaleria =
  '(max-width: 700px) 90vw, ' +
  '(max-width: 900px) calc(45vw - 10px), ' +
  '(max-width: 1222px) calc(30vw - 13.3px), 353.3px';

let total = 0;

for (const pagina of paginas) {
  const archivo = path.join(raiz, pagina);
  let html = fs.readFileSync(archivo, 'utf8');
  let numeroImagen = 0;
  let cambios = 0;

  html = html.replace(/<img\b[^>]*>/gi, etiqueta => {
    numeroImagen++;

    const coincidencia = etiqueta.match(
      /\bsrc="((?:\.\.\/|\.\/)src\/images\/)([^"/]+)\.jpg"/i
    );

    if (!coincidencia || /\bsrcset\s*=/i.test(etiqueta)) {
      return etiqueta;
    }

    const ruta = coincidencia[1] + 'optimizadas/';
    const nombre = coincidencia[2];

    let sizes;

    if (pagina === 'index.html') {
      if (nombre === 'portada') {
        sizes = sizesGrande;
      } else if (nombre === 'gastronomia') {
        sizes = sizesGastronomia;
      } else {
        sizes = sizesPortada;
      }
    } else if (pagina.startsWith('categoria/')) {
      sizes = sizesRecetario;
    } else {
      sizes = numeroImagen === 1
        ? sizesGrande
        : sizesGaleria;
    }

    const atributos = [
      `src="${ruta}${nombre}-768.webp"`,
      `srcset="${ruta}${nombre}-480.webp 480w,`,
      `        ${ruta}${nombre}-768.webp 768w,`,
      `        ${ruta}${nombre}-1200.webp 1200w"`,
      `sizes="${sizes}"`
    ].join('\n              ');

    cambios++;

    return etiqueta.replace(coincidencia[0], atributos);
  });

  fs.writeFileSync(archivo, html, 'utf8');

  total += cambios;
  console.log(`${pagina}: ${cambios} imágenes actualizadas`);
}

console.log(`Total: ${total} imágenes actualizadas`);
