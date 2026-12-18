

const Pila = require('../estructuras/Pila')

class Editor {
  constructor(registro) {
    this.registro = registro
    this.pilaDeshacer = new Pila()
    this.pilaRehacer = new Pila()
  }

  agregar(mascota, atencion) {
    this.registro.registrarAtencion(mascota, atencion)
    this.pilaDeshacer.apilar({ tipo: 'agregar', mascota, atencion })
    
    this.pilaRehacer.vaciar()
  }

  eliminar(mascota, condicion) {
    const historial = this.registro.obtenerHistorial(mascota)
    if (!historial) return null

    const eliminada = historial.eliminar(condicion)
    if (!eliminada) return null

    this.pilaDeshacer.apilar({ tipo: 'eliminar', mascota, atencion: eliminada })
    this.pilaRehacer.vaciar()
    return eliminada
  }

  deshacer() {
    const accion = this.pilaDeshacer.desapilar()
    if (!accion) {
      console.log('Nada que deshacer.')
      return false
    }

    const historial = this.registro.obtenerHistorial(accion.mascota)
    if (accion.tipo === 'agregar') {
      
      historial.eliminar((a) => a === accion.atencion)
    } else if (accion.tipo === 'eliminar') {
      
      this.registro.registrarAtencion(accion.mascota, accion.atencion)
    }

    this.pilaRehacer.apilar(accion)
    return true
  }

  rehacer() {
    const accion = this.pilaRehacer.desapilar()
    if (!accion) {
      console.log('Nada que rehacer.')
      return false
    }

    const historial = this.registro.obtenerHistorial(accion.mascota)
    if (accion.tipo === 'agregar') {
      this.registro.registrarAtencion(accion.mascota, accion.atencion)
    } else if (accion.tipo === 'eliminar') {
      historial.eliminar((a) => a === accion.atencion)
    }

    this.pilaDeshacer.apilar(accion)
    return true
  }
}

module.exports = Editor