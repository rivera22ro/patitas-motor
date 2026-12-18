

const ListaEnlazada = require('../src/estructuras/ListaEnlazada')
const Cola = require('../src/estructuras/Cola')
const Pila = require('../src/estructuras/Pila')
const { catalogo, contarServicios, rutaDeServicio, precioPaquete } = require('../src/dominio/catalogo')

function verificar(nombre, condicion) {
  console.log(`[${condicion ? 'OK' : 'FALLA'}] ${nombre}`)
}

console.log('=== PRUEBAS FINALES PATITAS v1.0 ===\n')


const lista = new ListaEnlazada()
verificar('Lista vacía: eliminar devuelve null', lista.eliminar((x) => x === 1) === null)
lista.agregarAlFinal(10)
lista.agregarAlInicio(5)
verificar('Lista normal: tamaño es 2 y cabeza es 5', lista.obtenerTamanio() === 2 && lista.cabeza.dato === 5)


const cola = new Cola()
verificar('Cola vacía: desencolar devuelve null', cola.desencolar() === null)
cola.encolar('A')
cola.encolar('B')
verificar('Cola normal (FIFO): sale A primero', cola.desencolar() === 'A' && cola.verFrente() === 'B')


const pila = new Pila()
verificar('Pila vacía: desapilar devuelve null', pila.desapilar() === null)
pila.apilar(1)
pila.apilar(2)
verificar('Pila normal (LIFO): sale 2 primero', pila.desapilar() === 2 && pila.verTope() === 1)


verificar('Catálogo normal: cuenta 9 servicios', contarServicios(catalogo) === 9)
verificar('Catálogo borde: servicio inexistente devuelve null', rutaDeServicio(catalogo, 'Peluquería') === null)
const cirugias = catalogo.subcategorias.find((c) => c.nombre === 'Cirugías')
verificar('Catálogo paquete: Cirugías cuesta 702000', precioPaquete(cirugias) === 702000)