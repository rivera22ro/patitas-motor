const {
  catalogo,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango
} = require('../src/catalogo')

console.log('=== PRUEBAS DE BÚSQUEDA Y RUTAS ===')
console.log('Buscar "Rabia" (primer nivel):', buscarServicio(catalogo, 'Rabia'))
console.log('Ruta "Gata" (nivel profundo):', rutaDeServicio(catalogo, 'Gata'))
console.log('Ruta "Peluquería" (no existe):', rutaDeServicio(catalogo, 'Peluquería'))

console.log('\n=== PAQUETE DE CIRUGÍAS ===')
const cirugias = catalogo.subcategorias.find((c) => c.nombre === 'Cirugías')
console.log('Precio paquete Cirugías (debe ser 702000):', precioPaquete(cirugias))

console.log('\n=== SERVICIOS ENTRE $80.000 Y $150.000 ===')
const enRango = serviciosEnRango(catalogo, 80000, 150000)
console.log(`Encontrados (${enRango.length}, deben ser 5):`)
for (const s of enRango) {
  console.log(`  - ${s.nombre}: $${s.precio.toLocaleString('es-CO')}`)
}