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
const input = document.getElementById("taskInput");
const botonAgregar = document.getElementById("addTskBtn");
const lista = document.getElementById("taskList");
const error = document.getElementById("errorMessage");

const gestor = new GestorDeTareas();

// Renderizar Tareas
const renderTareas = () => {
    lista.innerHTML = "";

    gestor.obtenerTareas().forEach(tarea => {
        const li = document.createElement("li");

        li.innerHTML = `
            <span class="${tarea.completada ? "tarea-completa" : ""}">
                ${tarea.nombre}
            </span>
            <div>
                <button onclick="editarTarea(${tarea.id})">Editar</button>
                <button onclick="eliminarTarea(${tarea.id})">Eliminar</button>
            </div>
        `;

        li.querySelector("span").addEventListener("click", () => {
            tarea.toggleEstado();
            gestor.guardar();
            renderTareas();
        });

        lista.appendChild(li);
    });
};

// Agregar Tarea 
botonAgregar.addEventListener("click", () => {
    const texto = input.value.trim();

    if (texto === ""){
        error.textContent = "No puedes agregar una tarea vacía.";
        return;
    }

    error.textContent = "";
    const nuevaTarea = new Tarea(texto);
    gestor.agregarTarea(nuevaTarea);
        input.value = "";
        renderTareas();
});

// Editar tarea 
window.editarTarea = (id) => {
    const tarea = gestor.tareas.find(t => t.id === id);
    if (!tarea) return;

    const nuevoNombre = prompt("Editar tarea:", tarea.nombre);

    if (nuevoNombre && nuevoNombre.trim() !== "") {
        tarea.editar(nuevoNombre.trim());
        gestor.guardar();
        renderTareas();
    }
};

// Eliminar Tareas 
window.eliminarTarea = (id) => {
    gestor.eliminarTarea(id);
    renderTareas();
};

// Cargar Tareas al Inicio 
renderTareas();