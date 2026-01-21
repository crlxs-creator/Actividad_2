// Tarea 
class Tarea{
    constructor(nombre, completada = false){
        this.id = Date.now();
        this.nombre = nombre;
        this.completada = completada;
    }

    toggleEstado(){
        this.completada = !this.completada;
    }

    editar(nuevoNombre){
        this.nombre = nuevoNombre;
    }
}

// Gestor de Tareas
class GestorDeTareas{
    constructor(){
        this.tareas = JSON.parse(localStorage.getItem("tareas")) || [];
    }

    agregarTarea(tarea){
        this.tareas.push(tarea);
        this.guardar();
    }

    eliminarTarea(id){
        this.tareas = this.tareas.filter(t => t.id !== id);
        this.guardar();
    }

    obtenerTareas(){
        return this.tareas;
    }

    guardar(){
        localStorage.setItem("tareas", JSON.stringify(this.tareas));
    }
}

// DOM 
