

const Recepcion = require('./Recepcion')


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
  { hora: '8:00', mascota: 'Toby', tipo: 'General', motivo: 'Control de vacunas' },
  { hora: '8:05', mascota: 'Max', tipo: 'General', motivo: 'Revisión de piel' },
  { hora: '8:10', mascota: 'Luna', tipo: 'Urgencia', motivo: 'Intoxicación' },
  { hora: '8:20', mascota: 'Simón', tipo: 'General', motivo: 'Corte de uñas' },
  { hora: '8:25', mascota: 'Kira', tipo: 'Urgencia', motivo: 'Herida en pata' },
  { hora: '8:40', mascota: 'Nala', tipo: 'General', motivo: 'Desparasitación' },
  { hora: '9:00', mascota: 'Rocky', tipo: 'Urgencia', motivo: 'Dificultad para respirar' }
].map((t) => ({ ...t, minutoLlegada: aMinutos(t.hora) }))

const recepcion = new Recepcion()
const DURACION_ATENCION = 20

let indiceLlegada = 0
let reloj = llegadas[0].minutoLlegada
let atendidos = 0

let esperaUrgencias = 0
let cuentaUrgencias = 0
let esperaGenerales = 0
let cuentaGenerales = 0

console.log('=== SIMULACIÓN DE LA MAÑANA - PATITAS ===\n')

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

    console.log(
      `${paciente.mascota} (${paciente.tipo}) | Llegó: ${paciente.hora} | Atendido: ${aHora(reloj)} | Espera: ${espera} min`
    )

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

console.log('\n=== PROMEDIOS DE ESPERA ===')
console.log(`Urgencias: ${(esperaUrgencias / cuentaUrgencias).toFixed(2)} min`)
console.log(`Generales: ${(esperaGenerales / cuentaGenerales).toFixed(2)} min`)