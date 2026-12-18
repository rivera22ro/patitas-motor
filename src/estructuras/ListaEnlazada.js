

const Nodo = require('./Nodo')

class ListaEnlazada {
  constructor() {
    this.cabeza = null
    this.cola = null
    this.tamanio = 0
  }


  estaVacia() {
    return this.tamanio === 0
  }

  obtenerTamanio() {
    return this.tamanio
  }

  agregarAlFinal(dato) {
    const nuevo = new Nodo(dato)
    if (this.estaVacia()) {
      this.cabeza = nuevo
      this.cola = nuevo
    } else {
      this.cola.siguiente = nuevo
      this.cola = nuevo
    }
    this.tamanio++
  }

  agregarAlInicio(dato) {
    const nuevo = new Nodo(dato)
    if (this.estaVacia()) {
      this.cabeza = nuevo
      this.cola = nuevo
    } else {
      nuevo.siguiente = this.cabeza
      this.cabeza = nuevo
    }
    this.tamanio++
  }

  recorrer(callback) {
    let actual = this.cabeza
    while (actual !== null) {
      callback(actual.dato)
      actual = actual.siguiente
    }
  }

  aArreglo() {
    const resultado = []
    this.recorrer((dato) => resultado.push(dato))
    return resultado
  }

  buscar(condicion) {
    let actual = this.cabeza
    while (actual !== null) {
      if (condicion(actual.dato)) {
        return actual.dato
      }
      actual = actual.siguiente
    }
    return null
  }

  insertarDespuesDe(condicion, dato) {
    let actual = this.cabeza
    while (actual !== null) {
      if (condicion(actual.dato)) {
        const nuevo = new Nodo(dato)
        nuevo.siguiente = actual.siguiente
        actual.siguiente = nuevo
        if (actual === this.cola) {
          this.cola = nuevo
        }
        this.tamanio++
        return true
      }
      actual = actual.siguiente
    }
    return false
  }

  eliminar(condicion) {
    if (this.estaVacia()) {
      return null
    }

    let anterior = null
    let actual = this.cabeza

    while (actual !== null) {
      if (condicion(actual.dato)) {
        // Caso 1: eliminar la cabeza
        if (anterior === null) {
          this.cabeza = actual.siguiente
          if (this.cabeza === null) {
            this.cola = null // era el único nodo
          }
        } else {
          // Caso 2 y 3: eliminar nodo intermedio o cola
          anterior.siguiente = actual.siguiente
          if (actual === this.cola) {
            this.cola = anterior
          }
        }
        this.tamanio--
        return actual.dato
      }
      anterior = actual
      actual = actual.siguiente
    }

    return null
  }

/* metodo recursivo */

  tamanioRecursivo() {
    function contar(nodo) {
      if (nodo === null) return 0
      return 1 + contar(nodo.siguiente)
    }
    return contar(this.cabeza)
  }

  costoTotalRecursivo() {
    function sumar(nodo) {
      if (nodo === null) return 0
      return nodo.dato.costo + sumar(nodo.siguiente)
    }
    return sumar(this.cabeza)
  }

  buscarRecursivo(condicion) {
    function buscarNodo(nodo) {
      if (nodo === null) return null
      if (condicion(nodo.dato)) return nodo.dato
      return buscarNodo(nodo.siguiente)
    }
    return buscarNodo(this.cabeza)
  }

  imprimirAlReves() {
    function recorrerInverso(nodo) {
      if (nodo === null) return
      recorrerInverso(nodo.siguiente) // primero baja hasta el final
      console.log(`  - ${nodo.dato.fecha} | ${nodo.dato.motivo} | $${nodo.dato.costo.toLocaleString('es-CO')}`)
    }
    recorrerInverso(this.cabeza)
  }



}

module.exports = ListaEnlazada