

const RegistroClinico = require('../src/RegistroClinico')
const Editor = require('../src/Editor')

const registro = new RegistroClinico()
const editor = new Editor(registro)

const mascota = 'Lola'
const A = { fecha: '01/03', motivo: 'A', veterinario: 'Dra. Ríos', costo: 50000 }
const B = { fecha: '02/03', motivo: 'B', veterinario: 'Dr. Gómez', costo: 40000 }
const C = { fecha: '03/03', motivo: 'C', veterinario: 'Dra. Ríos', costo: 60000 }

function mostrar(paso) {
  const historial = registro.obtenerHistorial(mascota)
  const motivos = historial ? historial.aArreglo().map((x) => x.motivo) : []
  console.log(`\n${paso}`)
  console.log('  Historial:', motivos)
  console.log('  Deshacer:', editor.pilaDeshacer.resumen())
  console.log('  Rehacer:', editor.pilaRehacer.resumen())
}

editor.agregar(mascota, A)
mostrar('1. agregar A')

editor.agregar(mascota, B)
mostrar('2. agregar B')

editor.eliminar(mascota, (x) => x.motivo === 'A')
mostrar('3. eliminar A')

editor.deshacer()
mostrar('4. deshacer (revierte eliminar A)')

editor.deshacer()
mostrar('5. deshacer (revierte agregar B)')

editor.rehacer()
mostrar('6. rehacer (vuelve a agregar B)')

editor.agregar(mascota, C)
mostrar('7. agregar C (vacía la pila de rehacer)')

editor.rehacer()
mostrar('8. rehacer (no debe hacer nada)')