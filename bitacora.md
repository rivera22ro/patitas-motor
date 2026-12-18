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