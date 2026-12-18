

const ListaEnlazada = require('../src/ListaEnlazada')

function estado(lista, titulo) {
  console.log(`\n[${titulo}]`)
  console.log('Datos:', lista.aArreglo())
  console.log('Cabeza:', lista.cabeza ? lista.cabeza.dato : null)
  console.log('Cola:', lista.cola ? lista.cola.dato : null)
  console.log('Tamaño:', lista.obtenerTamanio())
}

/*----------------*/

const l1 = new ListaEnlazada()
l1.agregarAlFinal('A')
estado(l1, '1. Agregar al final en lista vacía')

l1.agregarAlFinal('B')
estado(l1, '2. Agregar al final con 1 nodo')

l1.agregarAlFinal('C')
estado(l1, '3. Agregar al final con varios nodos')

const l2 = new ListaEnlazada()
l2.agregarAlInicio('X')
estado(l2, '4. Agregar al inicio en lista vacía')

l2.agregarAlInicio('Y')
estado(l2, '5. Agregar al inicio con 1 nodo')

l2.agregarAlInicio('Z')
estado(l2, '6. Agregar al inicio con varios nodos')

/*---------*/
console.log('\n=== CASOS BORDE MINIRETO 3 ===')
const l3 = new ListaEnlazada()
console.log('Eliminar en lista vacía:', l3.eliminar((x) => x === 'A'))

l3.agregarAlFinal('UNICO')
console.log('Eliminar único nodo:', l3.eliminar((x) => x === 'UNICO'))
estado(l3, 'Después de eliminar único nodo')

l3.agregarAlFinal('1')
l3.agregarAlFinal('2')
l3.agregarAlFinal('3')
console.log('Eliminar cabeza:', l3.eliminar((x) => x === '1'))
estado(l3, 'Después de eliminar cabeza')

console.log('Eliminar cola:', l3.eliminar((x) => x === '3'))
estado(l3, 'Después de eliminar cola (cola.siguiente === null?)', )
console.log('cola.siguiente:', l3.cola.siguiente)

console.log('Eliminar inexistente:', l3.eliminar((x) => x === '99'))
estado(l3, 'Después de intentar eliminar inexistente')

l3.insertarDespuesDe((x) => x === '2', '4')
estado(l3, 'Después de insertar después de la cola')