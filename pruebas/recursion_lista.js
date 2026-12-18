const RegistroClinico = require('../src/RegistroClinico')
const ListaEnlazada = require('../src/ListaEnlazada')

const registro = new RegistroClinico()

registro.registrarAtencion('Lola', { fecha: '02/02', motivo: 'Vacunación anual', veterinario: 'Dra. Ríos', costo: 85000 })
registro.registrarAtencion('Lola', { fecha: '15/03', motivo: 'Control de peso', veterinario: 'Dr. Gómez', costo: 40000 })
registro.registrarAtencion('Lola', { fecha: '20/05', motivo: 'Limpieza dental', veterinario: 'Dra. Ríos', costo: 150000 })

registro.registrarAtencion('Toby', { fecha: '10/01', motivo: 'Consulta por cojera', veterinario: 'Dr. Gómez', costo: 60000 })
registro.registrarAtencion('Toby', { fecha: '12/01', motivo: 'Radiografía de pata', veterinario: 'Dr. Gómez', costo: 120000 })
registro.registrarAtencion('Toby', { fecha: '05/04', motivo: 'Vacunación anual', veterinario: 'Dra. Ríos', costo: 85000 })

registro.registrarAtencion('Mía', { fecha: '18/02', motivo: 'Esterilización', veterinario: 'Dra. Ríos', costo: 280000 })
registro.registrarAtencion('Mía', { fecha: '25/02', motivo: 'Control posquirúrgico', veterinario: 'Dra. Ríos', costo: 0 })

console.log('=== COMPARACIÓN ITERATIVO vs RECURSIVO ===')
for (const nombre of registro.obtenerMascotas()) {
  const h = registro.obtenerHistorial(nombre)
  console.log(`\n${nombre}:`)
  console.log('  Tamaño iterativo:', h.obtenerTamanio(), '| recursivo:', h.tamanioRecursivo())
  console.log('  Costo total recursivo: $' + h.costoTotalRecursivo().toLocaleString('es-CO'))
  const vac = h.buscarRecursivo((a) => a.motivo.toLowerCase().includes('vacunación'))
  console.log('  Buscar vacunación (recursivo):', vac ? vac.fecha : 'sin registro')
  console.log('  Imprimir al revés (de la más reciente a la más antigua):')
  h.imprimirAlReves()
}

// Prueba de desbordamiento con 100.000 atenciones
console.log('\n=== PRUEBA CON 100.000 ATENCIONES ===')
const gigante = new ListaEnlazada()
for (let i = 0; i < 100000; i++) {
  gigante.agregarAlFinal({ costo: 1000 })
}

try {
  console.log('Tamaño recursivo:', gigante.tamanioRecursivo())
} catch (error) {
  console.log('Error capturado:', error.name + ':', error.message)
}