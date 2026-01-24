//Convierte minutos a horas y minutos
document.getElementById("btnConvertir").addEventListener("click", () => {
    const min = parseInt(document.getElementById("minutos").value);
    const salida = document.getElementById("tiempoResultado");

    if (isNaN(min) || min < 0) {
        salida.textContent = "Error: Ingresa un número de minutos válido.";
        return;
    }

    const horas = Math.floor(min / 60);
    const minutos = min % 60;

    salida.textContent = `${horas} horas ${minutos} minutos`;
});
