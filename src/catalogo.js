

const catalogo = {
  nombre: 'Patitas',
  servicios: [],
  subcategorias: [
    {
      nombre: 'Consultas',
      servicios: [
        { nombre: 'Consulta general', precio: 60000 },
        { nombre: 'Consulta a domicilio', precio: 90000 }
      ],
      subcategorias: [
        {
          nombre: 'Especializada',
          servicios: [
            { nombre: 'Dermatología', precio: 110000 },
            { nombre: 'Cardiología', precio: 130000 }
          ],
          subcategorias: []
        }
      ]
    },
    {
      nombre: 'Cirugías',
      servicios: [],
      subcategorias: [
        {
          nombre: 'Esterilización',
          servicios: [
            { nombre: 'Gata', precio: 280000 },
            { nombre: 'Perra', precio: 350000 }
          ],
          subcategorias: []
        },
        {
          nombre: 'Limpieza dental',
          servicios: [
            { nombre: 'Con anestesia', precio: 150000 }
          ],
          subcategorias: []
        }
      ]
    },
    {
      nombre: 'Vacunas',
      servicios: [
        { nombre: 'Rabia', precio: 45000 },
        { nombre: 'Triple felina', precio: 85000 }
      ],
      subcategorias: []
    }
  ]
}


function contarServicios(categoria) {
  let total = categoria.servicios.length
  for (const sub of categoria.subcategorias) {
    total += contarServicios(sub)
  }
  return total
}


function listarCatalogo(categoria, nivel = 0) {
  const sangria = '  '.repeat(nivel)
  console.log(`${sangria}- ${categoria.nombre}`)

  for (const servicio of categoria.servicios) {
    console.log(`${sangria}  * ${servicio.nombre}: $${servicio.precio.toLocaleString('es-CO')}`)
  }

  for (const sub of categoria.subcategorias) {
    listarCatalogo(sub, nivel + 1)
  }
}


function profundidad(categoria) {
  if (categoria.subcategorias.length === 0) {
    return 1
  }

  let maxHijo = 0
  for (const sub of categoria.subcategorias) {
    const profHijo = profundidad(sub)
    if (profHijo > maxHijo) {
      maxHijo = profHijo
    }
  }
  return 1 + maxHijo
}

module.exports = {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad
}


if (require.main === module) {
  console.log('=== CATÁLOGO ORIGINAL ===')
  listarCatalogo(catalogo)
  console.log('\nTotal servicios (debe ser 9):', contarServicios(catalogo))
  console.log('Profundidad original (debe ser 3):', profundidad(catalogo))

 
  const especializada = catalogo.subcategorias[0].subcategorias[0]
  especializada.subcategorias.push({
    nombre: 'Oftalmología',
    servicios: [{ nombre: 'Revisión ocular', precio: 95000 }],
    subcategorias: []
  })

  console.log('\n=== CATÁLOGO ACTUALIZADO (CON OFTALMOLOGÍA) ===')
  listarCatalogo(catalogo)
  console.log('\nTotal servicios actualizado (debe ser 10):', contarServicios(catalogo))
  console.log('Profundidad actualizada (debe ser 4):', profundidad(catalogo))
}