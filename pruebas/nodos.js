const Nodo = require('../src/Nodo')

// Crear los tres nodos con las atenciones de Lola
const nodo1 = new Nodo({
  fecha: '02/02',
  motivo: 'Vacunación anual',
  veterinario: 'Dra. Ríos',
  costo: 85000
})

const nodo2 = new Nodo({
  fecha: '15/03',
  motivo: 'Control de peso',
  veterinario: 'Dr. Gómez',
  costo: 40000
})

const nodo3 = new Nodo({
  fecha: '20/05',
  motivo: 'Limpieza dental',
  veterinario: 'Dra. Ríos',
  costo: 150000
})

// Enlazar manualmente en orden cronológico
nodo1.siguiente = nodo2
nodo2.siguiente = nodo3

const cabeza = nodo1

// Primer recorrido: imprimir cada atención
console.log('--- Historial de Lola ---')
let actual = cabeza
while (actual !== null) {
  const { fecha, motivo, veterinario, costo } = actual.dato
  console.log(`${fecha} | ${motivo} | ${veterinario} | $${costo.toLocaleString('es-CO')}`)
  actual = actual.siguiente
}

// Segundo recorrido: calcular costo total
let costoTotal = 0
actual = cabeza
while (actual !== null) {
  costoTotal += actual.dato.costo
  actual = actual.siguiente
}

console.log(`\nCosto total del historial: $${costoTotal.toLocaleString('es-CO')}`)