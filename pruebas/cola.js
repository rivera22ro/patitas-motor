const Cola = require('../src/Cola')

const cola = new Cola()


console.log('Desencolar en cola vacía:', cola.desencolar())
console.log('Frente en cola vacía:', cola.verFrente())
console.log('frente:', cola.frente, '| final:', cola.final, '\n')


const turnos = [
  { mascota: 'Lola', tutor: 'Ana', horaLlegada: '08:00', motivo: 'Vacunación' },
  { mascota: 'Toby', tutor: 'Carlos', horaLlegada: '08:05', motivo: 'Control de peso' },
  { mascota: 'Mía', tutor: 'Laura', horaLlegada: '08:10', motivo: 'Esterilización' },
  { mascota: 'Max', tutor: 'Jorge', horaLlegada: '08:15', motivo: 'Revisión de piel' },
  { mascota: 'Nala', tutor: 'Sofía', horaLlegada: '08:20', motivo: 'Desparasitación' }
]

for (const turno of turnos) {
  cola.encolar(turno)
}

console.log(`Turnos en espera: ${cola.tamanio()}`)
console.log('Siguiente en fila (verFrente):', cola.verFrente().mascota, '\n')


console.log('--- Atención en orden de llegada (FIFO) ---')
while (!cola.estaVacia()) {
  const atendido = cola.desencolar()
  console.log(`${atendido.horaLlegada} | ${atendido.mascota} (tutor: ${atendido.tutor}) - ${atendido.motivo}`)
}

console.log('\nAl quedar vacía -> frente:', cola.frente, '| final:', cola.final, '| tamaño:', cola.tamanio())


const N = 100000
console.log(`\n=== Medición con ${N.toLocaleString('es-CO')} turnos ===`)

console.time('Cola (nodos)')
const colaPerf = new Cola()
for (let i = 0; i < N; i++) {
  colaPerf.encolar({ id: i })
}
for (let i = 0; i < N; i++) {
  colaPerf.desencolar()
}
console.timeEnd('Cola (nodos)')

console.time('Arreglo (push + shift)')
const arregloPerf = []
for (let i = 0; i < N; i++) {
  arregloPerf.push({ id: i })
}
for (let i = 0; i < N; i++) {
  arregloPerf.shift()
}
console.timeEnd('Arreglo (push + shift)')