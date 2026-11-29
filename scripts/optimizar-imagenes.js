
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

// Directorios de origen y destino
const origen = path.join(__dirname, '../src/images');
const destino = path.join(origen, 'optimizadas');

// Configuración de las imágenes responsive
const anchuras = [480, 768, 1200];
const calidad = 80;

async function optimizarImagenes() {
  fs.mkdirSync(destino, { recursive: true });

  const archivos = fs.readdirSync(origen)
    .filter(archivo => /\.jpe?g$/i.test(archivo));

  const resultados = [];

  for (const archivo of archivos) {
    const entrada = path.join(origen, archivo);
    const nombre = path.parse(archivo).name;
    const pesoOriginal = fs.statSync(entrada).size;

    for (const anchura of anchuras) {
      const salida = path.join(
        destino,
        `${nombre}-${anchura}.webp`
      );

      await sharp(entrada)
        .rotate()
        .resize({
          width: anchura,
          withoutEnlargement: true
        })
        .webp({ quality: calidad })
        .toFile(salida);

      const pesoNuevo = fs.statSync(salida).size;
      const reduccion =
        (1 - pesoNuevo / pesoOriginal) * 100;

      resultados.push({
        imagen: archivo,
        formatoOriginal: 'JPEG',
        formatoNuevo: 'WebP',
        anchura,
        pesoOriginal,
        pesoNuevo,
        reduccion: reduccion.toFixed(2) + '%'
      });
    }
  }

  console.table(resultados);

  fs.writeFileSync(
    path.join(__dirname, 'resultados-optimizacion.json'),
    JSON.stringify(resultados, null, 2)
  );

  console.log('Optimización finalizada correctamente.');
}

optimizarImagenes().catch(error => {
  console.error('Error durante la optimización:', error);
  process.exitCode = 1;
});
