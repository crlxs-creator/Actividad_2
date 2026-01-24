//Cuenta caracteres y muestra alerta al llegar al límite
const textarea = document.getElementById("mensaje");
const contador = document.getElementById("contador");
const alerta = document.getElementById("alerta");

textarea.addEventListener("input", () => {
    const longitud = textarea.value.length;
    contador.textContent = `${longitud} / 100`;

    alerta.textContent = longitud === 100 ? "Has llegado al límite" : "";
});
