const Recepcion = require('./Recepcion')
const RegistroClinico = require('./RegistroClinico')
const Editor = require('./Editor')

function aMinutos(horaTexto) {
  const [horas, minutos] = horaTexto.split(':').map(Number)
  return horas * 60 + minutos
}

function aHora(totalMinutos) {
  const horas = Math.floor(totalMinutos / 60)
  const minutos = totalMinutos % 60
  return `${horas}:${String(minutos).padStart(2, '0')}`
}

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
const DURACION_ATENCION = 20

let indiceLlegada = 0
let reloj = llegadas[0].minutoLlegada
let atendidos = 0

let esperaUrgencias = 0
let cuentaUrgencias = 0
let esperaGenerales = 0
let cuentaGenerales = 0

console.log('=== SIMULACIÓN COMPLETA - PATITAS v0.2 ===\n')

while (atendidos < llegadas.length) {
  while (
    indiceLlegada < llegadas.length &&
    llegadas[indiceLlegada].minutoLlegada <= reloj
  ) {
    recepcion.registrarLlegada(llegadas[indiceLlegada])
    indiceLlegada++
  }

  if (recepcion.hayEsperando()) {
    const paciente = recepcion.llamarSiguiente()
    const espera = reloj - paciente.minutoLlegada
    const horaAtencion = aHora(reloj)

    console.log(
      `${paciente.mascota} (${paciente.tipo}) | Llegó: ${paciente.hora} | Atendido: ${horaAtencion} | Espera: ${espera} min`
    )

    const atencion = {
      fecha: horaAtencion,
      motivo: paciente.motivo,
      veterinario: paciente.veterinario,
      costo: paciente.costo
    }

    
    if (paciente.mascota === 'Kira') {
      console.log('  [Error] La recepcionista registró la atención de Kira en Toby por error.')
      editor.agregar('Toby', atencion)
      console.log('  [Deshacer] Se revierte el error usando editor.deshacer()...')
      editor.deshacer()
      console.log('  [Correcto] Ahora se registra la atención en el historial de Kira.')
      editor.agregar(paciente.mascota, atencion)
    } else {
      editor.agregar(paciente.mascota, atencion)
    }

    if (paciente.tipo === 'Urgencia') {
      esperaUrgencias += espera
      cuentaUrgencias++
    } else {
      esperaGenerales += espera
      cuentaGenerales++
    }

    reloj += DURACION_ATENCION
    atendidos++
  } else {
    reloj = llegadas[indiceLlegada].minutoLlegada
  }
}


console.log('\n=== PRUEBA DE SALA VACÍA ===')
const siguiente = recepcion.llamarSiguiente()
if (!siguiente) {
  console.log('No hay mascotas esperando en la sala en este momento.')
}

console.log('\n=== PROMEDIOS DE ESPERA ===')
console.log(`Urgencias: ${(esperaUrgencias / cuentaUrgencias).toFixed(2)} min`)
console.log(`Generales: ${(esperaGenerales / cuentaGenerales).toFixed(2)} min`)

console.log('\n=== HISTORIALES ACTUALIZADOS ===')
for (const mascota of registro.obtenerMascotas()) {
  const historial = registro.obtenerHistorial(mascota)
  console.log(`\n${mascota} (${historial.obtenerTamanio()} atención/es):`)
  historial.recorrer((a) => {
    console.log(`  - ${a.fecha} | ${a.motivo} | ${a.veterinario} | $${a.costo.toLocaleString('es-CO')}`)
  })
}