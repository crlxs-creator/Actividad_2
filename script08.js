//Calcula promedio y estado
document.getElementById("btnPromedio").addEventListener("click", () => {
    const calificaciones = [
        parseFloat(cal1.value),
        parseFloat(cal2.value),
        parseFloat(cal3.value)
    ];

    if (calificaciones.some(c => isNaN(c) || c < 0 || c > 100)) {
        promedioResultado.textContent = "Error: Las calificaciones deben estar entre 0 y 100.";
        return;
    }

    const promedio = calificaciones.reduce((a, b) => a + b) / 3;
    const estado = promedio >= 70 ? "Aprobado" : "Reprobado";

    promedioResultado.textContent = `Promedio: ${promedio.toFixed(2)} (${estado})`;
});
