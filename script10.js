//Calcula precio final con descuento
document.getElementById("btnDescuento").addEventListener("click", () => {
    const precio = parseFloat(document.getElementById("precio").value);
    const desc = parseFloat(document.getElementById("descuento").value);
    const salida = document.getElementById("descuentoResultado");

    if (precio <= 0) {
        salida.textContent = "Error: El precio debe ser mayor que 0.";
        return;
    }

    if (desc < 0 || desc > 100) {
        salida.textContent = "Error: El descuento debe estar entre 0 y 100.";
        return;
    }

    const final = precio * (1 - desc / 100);
    salida.textContent = `Precio original: ${precio} | Descuento: ${desc}% | Precio final: ${final}`;
});
