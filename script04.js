//Filtra una lista por texto
const filtro = document.getElementById("filtro");
const items = document.querySelectorAll("#listaNombres li");
const mensaje = document.getElementById("mensajeFiltro");

filtro.addEventListener("input", () => {
    const texto = filtro.value.toLowerCase();
    let coincidencias = 0;

    items.forEach(li => {
        if (li.textContent.toLowerCase().includes(texto)) {
            li.style.display = "";
            coincidencias++;
        } else {
            li.style.display = "none";
        }
    });

    mensaje.textContent = coincidencias === 0 ? "No se encontraron resultados" : "";
});
