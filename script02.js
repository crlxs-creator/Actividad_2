// Calcula el IMC y determina categoría
document.getElementById('btnIMC').addEventListener('click', () => {
    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value);
    const res = document.getElementById('imcResultado');

    if (peso > 0 && altura > 0) {
        const imc = (peso / (altura ** 2)).toFixed(2);
        let cat = "";

        if (imc < 18.5) cat = "Bajo peso";
        else if (imc <= 24.9) cat = "Normal";
        else if (imc <= 29.9) cat = "Sobrepeso";
        else cat = "Obesidad";

        res.textContent = `IMC: ${imc} (${cat})`;
    } else {
        res.textContent = "Por favor, ingresa valores válidos.";
    }
});
