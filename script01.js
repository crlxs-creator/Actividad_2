// Suma de dos numeros con validacion 
document.getElementById('btnSumar').addEventListener('click', () => {
    const a = document.getElementById('numA').value;
    const b = document.getElementById('numB').value;
    const res = document.getElementById('resultadoSuma');

    if (a === "" || b === "") {
        res.textContent = "Error: Ingresa ambos números.";
        res.style.color = "red";
    } else if (isNaN(a) || isNaN(b)) {
        res.textContent = "Error: Los valores deben ser numéricos.";
        res.style.color = "red";
    } else {
        const suma = parseFloat(a) + parseFloat(b);
        res.textContent = `Resultado: ${suma}`;
        res.style.color = "black";
    }
});