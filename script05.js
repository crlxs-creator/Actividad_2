//Formatea nombre completo
document.getElementById("btnFormatear").addEventListener("click", () => {
    const nombre = document.getElementById("nombre").value.trim();
    const apP = document.getElementById("apellidoPaterno").value.trim();
    const apM = document.getElementById("apellidoMaterno").value.trim();
    const salida = document.getElementById("nombreCompleto");

    if (!nombre || !apP) {
        salida.textContent = "Error: Ingresa al menos nombre y apellido paterno.";
        return;
    }

    salida.textContent = `${apP} ${apM}, ${nombre}`;
});
