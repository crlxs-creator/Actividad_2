//Convertidor de texto
const texto = document.getElementById("textoOriginal");
const salida = document.getElementById("textoResultado");

mayus.onclick = () => salida.textContent = texto.value.toUpperCase();
minus.onclick = () => salida.textContent = texto.value.toLowerCase();
longitud.onclick = () => salida.textContent = `Longitud: ${texto.value.length} caracteres`;
