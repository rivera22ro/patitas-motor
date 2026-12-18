

# patitas-motor
Motor v0.1 para gestionar historiales clínicos de la clínica veterinaria Patitas usando listas enlazadas 

# Estructuras incluidas
 src/Nodo.js: unidad minima que almacena una atención y la referencia al siguiente nodo.
 src/ListaEnlazada.js: lista simplemente enlazada con referencias a cabeza, cola y tamaño.
 src/RegistroClinico.js: indice de historiales por mascota usando Map.

# Cómo ejecutarlo
 Prueba de nodos : node pruebas/nodos.js
 Pruebas de lista y casos borde : node pruebas/lista.js
 Reporte clínico v0.1 : node src/reporte.js

 # patitas-motor (v1.0)

Sistema en Node.js para organizar la clínica veterinaria Patitas: historiales de mascotas, sala de espera con prioridad, opción de deshacer/rehacer cambios y catálogo de servicios por categorías.

# Cómo usarlo
 Ver todo funcionando: node demo.js
 Revisar que todo pase (OK/FALLA): node pruebas/todo.js

# ¿Qué usamos y qué tan rápido es?
| Parte | ¿Para qué sirve en Patitas? | ¿Qué hace? | Rapidez |

| Nodo | Pieza básica | Guarda un dato y apunta al siguiente | Al instante O(1) 
| ListaEnlazada | Historial de cada mascota | Agregar al inicio/final o buscar/borrar| Agregar: al instante O(1) / Buscar o borrar: según cantidad o(n) 
| Cola | Sala de espera (urgencias y generales) | El primero en llegar es el primero en salir | Al instante O(1) |
| Pila | Deshacer y rehacer cambios | El último cambio es el primero en revertirse | Al instante O(1) |
| Map | Buscar mascotas rápido | Encuentra el historial usando el nombre | Al instante O(1) |
| Recursión | Catálogo con categorías y subcategorías | Contar, mostrar, buscar rutas y armar paquetes | Revisa todo lo necesario O(n) |