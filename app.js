function calcularArea() {
    const inputLado = document.getElementById("lado");
    const resultado = document.getElementById("resultado");
    const valor = parseFloat(inputLado.value);

    if (isNaN(valor) || valor <= 0) {
        resultado.textContent = "⚠️ Ingresa un número válido y positivo.";
        resultado.className = "mensaje-error";
    } else {
        const area = valor * valor;
        resultado.textContent = `✅ El área del cuadrado es: ${area}`;
        resultado.className = "mensaje-correcto";
    }
}
