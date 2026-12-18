const RegistroClinico = require('./src/dominio/RegistroClinico')
const Recepcion = require('./src/dominio/Recepcion')
const Editor = require('./src/dominio/Editor')
const {
  catalogo,
  listarCatalogo,
  rutaDeServicio,
  precioPaquete
} = require('./src/dominio/catalogo')

function aMinutos(horaTexto) {
  const [h, m] = horaTexto.split(':').map(Number)
  return h * 60 + m
}

function aHora(totalMin) {
  const h = Math.floor(totalMin / 60)
  const m = totalMin % 60
  return `${h}:${String(m).padStart(2, '0')}`
}

console.log('====================================')
console.log('   MOTOR PATITAS v1.0 - DEMO')
console.log('====================================\n')


console.log('1. CATÁLOGO DE SERVICIOS')
listarCatalogo(catalogo)


console.log('\n2. SIMULACIÓN DE LA MAÑANA (URGENCIAS PRIMERO)')
const llegadas = [
  { hora: '8:00', mascota: 'Toby', tipo: 'General', motivo: 'Control de vacunas', veterinario: 'Dr. Gómez', costo: 40000 },
  { hora: '8:05', mascota: 'Max', tipo: 'General', motivo: 'Revisión de piel', veterinario: 'Dr. Gómez', costo: 60000 },
  { hora: '8:10', mascota: 'Luna', tipo: 'Urgencia', motivo: 'Intoxicación', veterinario: 'Dra. Ríos', costo: 150000 },
  { hora: '8:20', mascota: 'Simón', tipo: 'General', motivo: 'Corte de uñas', veterinario: 'Dr. Gómez', costo: 25000 },
  { hora: '8:25', mascota: 'Kira', tipo: 'Urgencia', motivo: 'Herida en pata', veterinario: 'Dra. Ríos', costo: 120000 },
  { hora: '8:40', mascota: 'Nala', tipo: 'General', motivo: 'Desparasitación', veterinario: 'Dra. Ríos', costo: 45000 },
  { hora: '9:00', mascota: 'Rocky', tipo: 'Urgencia', motivo: 'Dificultad para respirar', veterinario: 'Dra. Ríos', costo: 180000 }
].map((t) => ({ ...t, minutoLlegada: aMinutos(t.hora) }))

const recepcion = new Recepcion()
const registro = new RegistroClinico()
const editor = new Editor(registro)
const DURACION = 20

let i = 0
let reloj = llegadas[0].minutoLlegada
let atendidos = 0

while (atendidos < llegadas.length) {
  while (i < llegadas.length && llegadas[i].minutoLlegada <= reloj) {
    recepcion.registrarLlegada(llegadas[i])
    i++
  }

  if (recepcion.hayEsperando()) {
    const p = recepcion.llamarSiguiente()
    const horaAtencion = aHora(reloj)
    const espera = reloj - p.minutoLlegada
    console.log(`  ${p.mascota} (${p.tipo}) | Llegó: ${p.hora} | Atendido: ${horaAtencion} | Espera: ${espera} min`)

    editor.agregar(p.mascota, {
      fecha: horaAtencion,
      motivo: p.motivo,
      veterinario: p.veterinario,
      costo: p.costo
    })

    reloj += DURACION
    atendidos++
  } else {
    reloj = llegadas[i].minutoLlegada
  }
}


console.log('\n3. CORRECCIÓN CON DESHACER Y REHACER')
const errorAtencion = { fecha: '10:20', motivo: 'Error de prueba', veterinario: 'Dra. Ríos', costo: 0 }
editor.agregar('Toby', errorAtencion)
console.log('  Se agregó por error a Toby. Atenciones de Toby:', registro.obtenerHistorial('Toby').obtenerTamanio())
editor.deshacer()
console.log('  Después de deshacer(). Atenciones de Toby:', registro.obtenerHistorial('Toby').obtenerTamanio())
editor.rehacer()
console.log('  Después de rehacer(). Atenciones de Toby:', registro.obtenerHistorial('Toby').obtenerTamanio())
editor.deshacer()
console.log('  Después de deshacer() final (queda limpio). Atenciones de Toby:', registro.obtenerHistorial('Toby').obtenerTamanio())


console.log('\n4. HISTORIALES FINALES')
for (const mascota of registro.obtenerMascotas()) {
  const h = registro.obtenerHistorial(mascota)
  console.log(`  - ${mascota}: ${h.obtenerTamanio()} atención/es`)
}


console.log('\n5. BÚSQUEDA DE SERVICIO, RUTA Y PAQUETE')
const ruta = rutaDeServicio(catalogo, 'Gata')
console.log('  Ruta de "Gata":', ruta ? ruta.join(' > ') : 'No encontrado')
const cirugias = catalogo.subcategorias.find((c) => c.nombre === 'Cirugías')
console.log('  Precio paquete "Cirugías" (10% dcto): $' + precioPaquete(cirugias).toLocaleString('es-CO'))