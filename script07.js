//Valida email básico
document.getElementById("btnEmail").addEventListener("click", () => {
    const email = document.getElementById("email").value;
    const salida = document.getElementById("emailResultado");

    if (!email) {
        salida.textContent = "Ingresa un email";
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        salida.textContent = "Email no válido";
        return;
    }

    salida.textContent = "Email válido";
});
