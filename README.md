#  Gestor de Tareas 

Una aplicación web moderna y funcional diseñada para gestionar pendientes diarios. El proyecto utiliza un enfoque de **Programación Orientada a Objetos** y asegura la persistencia de datos mediante el uso del almacenamiento local del navegador (**LocalStorage**).

---

## Funcionalidades Principales

* **Persistencia Total:** Las tareas se guardan automáticamente y no se pierden al cerrar o recargar el navegador.
* **Gestión Completa (CRUD):** Permite crear, leer, editar y eliminar tareas de forma sencilla.
* **Interfaz Responsiva:** Diseño adaptativo que funciona en dispositivos móviles, tablets y computadoras de escritorio.
* **Validación de Errores:** Control de entradas vacías para mantener una lista limpia.

---

## Arquitectura y Código Clave

El programa se basa en la separación de responsabilidades, dividiendo la lógica de los objetos de la manipulación visual del DOM.

### 1. Modelo de Datos (`Class Tarea`)
Cada tarea es un objeto independiente con un ID único basado en el tiempo, lo que permite identificarlas y manipularlas sin errores.

```javascript
class Tarea {
    constructor(nombre, completada = false) {
        this.id = Date.now(); 
        this.nombre = nombre;
        this.completada = completada;
    }

    toggleEstado() {
        this.completada = !this.completada; // Cambia entre completado y pendiente
    }
}
```
### 2. Gestión de Datos (`Class GestorDeTareas`)
Esta clase centraliza la lógica de almacenamiento. Su función principal es servir de puente entre la aplicación y el 
localsotrage, garantizando que los datos persistan incluso si el usuario refresca la pagina o cierra el navegador. 
```javascript
class GestorDeTareas {
    constructor() {
        // Carga tareas previas de localStorage o inicia un array vacío si no hay datos
        this.tareas = JSON.parse(localStorage.getItem("tareas")) || [];
    }

    guardar() {
        // Convierte el array de objetos a una cadena JSON para su almacenamiento
        localStorage.setItem("tareas", JSON.stringify(this.tareas));
    }

    obtenerTareas() {
        return this.tareas;
    }
}
```

### 3. Manipulación del DOM (`renderTareas`)
La función **renderTareas** actua como el motor de renderizado de la aplicación.Se encarga de transformar los datos almacenados 
en elementos visuales dentro del **DOM**

**Proceso de Renderizado:**
**Limpieza:** Se vacía el contenedor lista.innerHTML = "" para evitar que las tareas se dupliquen cada vez que se actualiza la vista.

**Iteración:** Recorre el arreglo de tareas obtenido del gestor.

**Inyección de HTML:** Crea elementos <li> dinámicamente, aplicando clases CSS condicionales (como tarea-completa) según el estado de la tarea.
```javascript
const renderTareas = () => {
    lista.innerHTML = ""; // Limpia la lista para evitar duplicados

    gestor.obtenerTareas().forEach((tarea, index) => {
        const li = document.createElement("li");
        
        // Estructura interna de la tarea con botones de acción
        li.innerHTML = `
            <span class="${tarea.completada ? "tarea-completa" : ""}">
                ${index + 1}. ${tarea.nombre}
            </span>
            <div>
                <button onclick="editarTarea(${tarea.id})">Editar</button>
                <button onclick="eliminarTarea(${tarea.id})">Eliminar</button>
            </div>
        `;
        lista.appendChild(li);
    });
};
```
