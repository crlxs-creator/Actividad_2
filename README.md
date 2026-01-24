# Ejercicios de DOM con JavaScript
Este repositorio contiene una serie de ejercicios prácticos enfocados en el uso de **JavaScript y el DOM**.  
Los ejemplos incluyen validación de formularios, manipulación de texto, cálculos básicos y respuestas dinámicas a eventos del usuario.

## 1. Suma de dos números con validación 
**Código**
```javascript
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
```
**Salida**
![Ejercicio 1](images/1.png)

## 2. Calculadora de IMC
**Código**
```javascript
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
```
**Salida**
![Ejercicio 2](images/2.png)

## 3. Cuenta caracteres y muestra alerta al llegar al límite
**Código** 
```javascript
const textarea = document.getElementById("mensaje");
const contador = document.getElementById("contador");
const alerta = document.getElementById("alerta");

textarea.addEventListener("input", () => {
    const longitud = textarea.value.length;
    contador.textContent = `${longitud} / 100`;

    alerta.textContent = longitud === 100 ? "Has llegado al límite" : "";
});
```
**Salida**
![Ejercicio 3](images/3.png)

## 4. Filtra una lista por texto 
```javascript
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
```
**Salida**
![Ejercicio 4](images/4.png)
![Ejercicio 4]( images/4.1.png)

## 5. Formatea nombre completo
**Código**
```javascript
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
```
**Salida**
![Ejercicio 5](images/5.png)

## 6. Convierte minutos a horas y minutos
**Codigo**
```javascript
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
```
**Salida**
![Ejercicio 6](images/6.png)

## 7. Valida email básico
**Código**
```javascript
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
```
**Salida**
![Ejercicio 7](images/7.png)
![Ejercicio 7](images/7.1.png)

## 8. Calcula promedio y estado
**Código**
```javascript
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
```
**Salida**
![Ejercico 8](images/8.png)

## 9. Convertidor de texto 
**Código**
```javascript
const texto = document.getElementById("textoOriginal");
const salida = document.getElementById("textoResultado");

mayus.onclick = () => salida.textContent = texto.value.toUpperCase();
minus.onclick = () => salida.textContent = texto.value.toLowerCase();
longitud.onclick = () => salida.textContent = `Longitud: ${texto.value.length} caracteres`;
```
**Salida**
![Ejercicio 9](images/Mayus9.png)
![Ejercicio 9](images/Minus9.png)
![Ejercicio 9](images/Long9.png)

## 10. Calcula el precio final con descuento 
**Código**
```javascript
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
```
**Salida**
![Ejercicio 10](images/10.png)
