# Bitácora — Motor Patitas
    
#           Dia 1

**Diagrama de nodos y enlace perdido**
¿Qué pasa si asignamos null al siguiente del primer nodo (nodo1.siguiente = null)?
El recorrido con while (actual !== null) imprime únicamente la primera atención (02/02) y luego se detiene. Los nodos 2 y 3 quedan inalcanzables porque nadie guarda una referencia hacia ellos y la cadena se rompió.

 **Cambios de referencias en ListaEnlazada**
Lista vacía: cabeza = nuevo, cola = nuevo.
Agregar al final (1 o varios nodos): cola.siguiente = nuevo, cola = nuevo.
Agregar al inicio (1 o varios nodos): nuevo.siguiente = cabeza, cabeza = nuevo.

#   Método         Complejidad
agregarAlFinal        O(1)
agregarAlInicio       O(1)
recorrer              O(n)
aArreglo              O(n)
estaVacia             O(1)
obtenerTamanio        O(1)

 **Casos de eliminación**
Eliminar cabeza: cabeza = cabeza.siguiente (si queda null, también cola = null).
Eliminar nodo intermedio: anterior.siguiente = actual.siguiente.
Eliminar cola: anterior.siguiente = null, cola = anterior.
¿Por qué eliminar la cola en una lista simplemente enlazada requiere recorrerla (O(n))?
Porque aunque tenemos referencia directa a cola, en una lista simplemente enlazada los nodos solo apuntan hacia adelante (siguiente). Para poder actualizar cola al nodo anterior y poner su siguiente en null, necesitamos recorrer desde cabeza hasta encontrar cuál es el penúltimo nodo.

Tabla comparativa (ListaEnlazada vs. Arreglo)

#    Operación                         ListaEnlazada       Arreglo
Agregar al final                            O(1)            O(1) amortizado
Agregar al inicio                           O(1)            O(n)
Acceder a la atención número k              O(n)            O(1)
Buscar                                      O(n)            O(n)
Eliminar la primera                         O(1)            O(n)

#                     Dia 2

 **Medición con 100.000 turnos**
 Cola (nodos): 22.068ms
 Arreglo (push + shift): 620.91ms

 #      Operación	                  Cola (nodos)	         Arreglo (push/shift)
Encolar (encolar / push)	             O(1)	                   O(1) amortizado
Desencolar (desencolar / shift)	         O(1)	                   O(n)
Ver frente (verFrente)	                 O(1)	                   O(1)

 Arreglo con shift(): Es como una fila de sillas numeradas (0, 1, 2...). Cuando atienden al de la silla 0, todos los demás tienen que pararse y correrse una silla a la izquierda para llenar el hueco. Con 100.000 turnos, eso es un trabajo enorme y por eso tardó 620.91ms (costo O(n) por cada turno).
 Cola con nodos: Nadie se mueve de su puesto. Solo hay un letrero (frente) que señala al primero de la fila. Cuando lo atienden, simplemente movemos el letrero al siguiente. No importa si hay 5 o 100.000 turnos esperando: siempre es un solo paso y por eso tardó apenas 22.068ms costo O(1).

#     Urgencias primero 

1. 8:00 — Solo ha llegado Toby (General). Entra de una: 8:00 a 8:20 (espera: 0 min).
2. 8:20 — Ya llegaron Max (8:05, G), Luna (8:10, U) y Simón (8:20, G). Se atiende la urgencia Luna: 8:20 a 8:40 (espera: 10 min).
3. 8:40 — Ya llegaron Kira (8:25, U) y Nala (8:40, G). Se atiende la urgencia Kira: 8:40 a 9:00 (espera: 15 min).
4. 9:00 — Llega Rocky (9:00, U). Pasa de primero por ser urgencia: 9:00 a 9:20 (espera: 0 min).
5. 9:20 — Ya no hay urgencias. Entra Max (8:05, G): 9:20 a 9:40 (espera: 75 min).
6. 9:40 — Entra Simón (8:20, G): 9:40 a 10:00 (espera: 80 min).
7. 10:00 — Entra Nala (8:40, G): 10:00 a 10:20 (espera: 80 min).

 Promedio Urgencias: (10 + 15 + 0) / 3 = 8.33 min
 Promedio Generales: (0 + 75 + 80 + 80) / 4 = 58.75 min



 #  Deshacer y rehacer con dos pilas 

# ¿Por qué usé un arreglo para `Pila`?
Porque en una pila siempre agregamos y sacamos por el mismo lado (arriba, al final del arreglo) usando push y pop. Nadie tiene que correrse de lugar, así que todas las operaciones (apilar, desapilar, verTope, estaVacia, tamanio) son instantáneas O(1) y el código queda muy simple.

# Traza de los 8 pasos 
1. agregar A: Historial [A] | Deshacer [agregar(A)] | Rehacer []
2. agregar B: Historial [A, B] | Deshacer [agregar(A), agregar(B)] | Rehacer []
3. eliminar A: Historial [B] | Deshacer [agregar(A), agregar(B), eliminar(A)] | Rehacer []
4. deshacer: Historial [B, A] | Deshacer [agregar(A), agregar(B)] | Rehacer [eliminar(A)]
5. deshacer: Historial [A] | Deshacer [agregar(A)] | Rehacer [eliminar(A), agregar(B)]
6. rehacer: Historial [A, B] | Deshacer [agregar(A), agregar(B)] | Rehacer [eliminar(A)]
7. agregar C: Historial [A, B, C] | Deshacer [agregar(A), agregar(B), agregar(C)] | Rehacer []
8. rehacer: Sin cambios (la pila de rehacer está vacía). Historial [A, B, C]


## Resumen de estructuras — Patitas v0.2

 Estructura | Principio | Uso en Patitas | Operaciones principales y costo |
 ListaEnlazada | Secuencial (un nodo apunta al siguiente) | Historial clínico de cada mascota | Agregar inicio/final: O(1), Buscar/Eliminar: O(n) 
 Cola | FIFO (primero en entrar, primero en salir) | Sala de espera (urgencias y generales) | Encolar: O(1), Desencolar: O(1), Ver frente: O(1) 
 Pila | LIFO (último en entrar, primero en salir) | Botones Deshacer y Rehacer del editor | Apilar: O(1), Desapilar: O(1), Ver tope: O(1)
 Map (RegistroClinico) | Clave → Valor | Encontrar rápido el historial de una mascota por su nombre | Buscar/Guardar: O(1) promedio |


 #           Dia 3

 # Catálogo anidado 

# ¿Cómo funciona cada función?
 contarServicios: Cuenta los servicios de la carpeta actual y le suma los que haya en cada subcarpeta. Para cuando ya no hay más subcarpetas.
 listarCatalogo: Muestra el nombre de la carpeta y sus servicios con espacios hacia la derecha. Por cada subcarpeta adentro, hace lo mismo pero con un nivel más de espacio.
 profundidad: Mira qué tan honda es la carpeta más profunda y le suma 1 (el nivel actual). Si no tiene subcarpetas, devuelve 1.

# Ejemplo paso a paso: contarServicios("Cirugías")
 Entra a Cirugías (0 servicios propios) y revisa sus subcarpetas.
 Entra a Esterilización -> cuenta 2 (Gata y Perra).
 Entra a Limpieza dental -> cuenta 1 (Con anestesia).
 Vuelve a Cirugías, suma todo (0 + 2 + 1) y devuelve 3.

# Búsqueda, rutas y paquetes

# Error común: aplicar el 10% de descuento en cada llamada
En Cirugías hay 3 servicios que suman $780.000 (280.000 + 350.000 + 150.000).
 Forma correcta (descuento una sola vez al final): 780.000 * 0.9 = $702.000.
 Forma incorrecta (descuento en cada subcarpeta y luego otra vez arriba):
   En Esterilización: (280.000 + 350.000) * 0.9 = 567.000.
   En Limpieza dental: 150.000 * 0.9 = 135.000.
   Al volver a Cirugías y volver a aplicar 10%: (567.000 + 135.000) * 0.9 = $631.800.
  Esto cobraría $70.200 menos porque a cada servicio se le aplicó el descuento dos veces.

  # El historial de forma recursiva

 Resultados: Dieron igual que las versiones normales:
   Lola: 3 atenciones, $275.000, vacuna 02/02.
   Toby: 3 atenciones, $265.000, vacuna 05/04.
   Mía: 2 atenciones, $280.000, sin vacuna.
 imprimirAlReves(): Mostró de la más nueva a la más vieja porque primero baja hasta el último nodo y recién al devolverse va imprimiendo. JavaScript guarda el camino solo, sin usar arreglos ni pilas.
 Prueba con 100.000 atenciones: Salió el error RangeError: Maximum call stack size exceeded. Se llenó el espacio de memoria que JavaScript tiene para guardar tantas llamadas seguidas.
 Decisión final: Para el motor dejamos las versiones iterativas (normales) en tamaño, costo y búsqueda porque no llenan la memoria si hay muchos datos. La recursiva de imprimir al revés sirve solo para historiales cortos.


 #  Cierre — Patitas v1.0

Resumen de los 12 MiniRetos y qué usamos para cada problema:
 Nodo: la pieza básica para unir un dato con el siguiente.
 ListaEnlazada (Retos 2 y 3): para los historiales, porque permite agregar al inicio o al final en un solo paso.
 RegistroClinico (Reto 4): un Map para encontrar el historial de cada mascota por su nombre.
 Cola (Reto 5): fila FIFO para la sala de espera; mucho más rápida que Array.shift().
 Recepcion (Reto 6): dos colas separadas para atender urgencias antes que consultas generales.
 Pila y Editor (Reto 7): dos pilas LIFO para poder deshacer y rehacer cambios al instante.
 Simulación v0.2 (Reto 8): juntó recepción, editor e historiales en una mañana real.
 Catálogo recursivo (Retos 9 y 10): recursión para recorrer carpetas dentro de carpetas, buscar rutas y calcular paquetes.
 Historial recursivo (Reto 11): mostró que la recursión llena la memoria si la lista es gigante (100.000 datos).
 Lanzamiento v1.0 (Reto 12): código ordenado en estructuras/ y dominio/, demo.js, pruebas/todo.js y documentación lista.