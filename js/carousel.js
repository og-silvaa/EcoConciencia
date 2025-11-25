// ===== CARRUSEL DE DATOS =====
const facts = [
    "Cada año se vierten al océano más de 8 millones de toneladas de plástico.",
    "Un árbol adulto puede absorber hasta 22 kg de CO₂ al año.",
    "El 70% de la basura que generamos podría ser reciclada, pero solo reciclamos el 30%.",
    "Una bolsa de plástico tarda hasta 500 años en degradarse.",
    "Apagar las luces al salir de una habitación puede ahorrar hasta un 10% de energía.",
    "El agua cubre el 71% de la Tierra, pero solo el 2.5% es agua dulce.",
    "La deforestación contribuye al 20% de las emisiones globales de gases de efecto invernadero.",
    "Cada día se extinguen aproximadamente 150 especies de animales y plantas."
];

let currentFactIndex = 0;

function showFact() {
    document.getElementById('fact-text').textContent = `"${facts[currentFactIndex]}"`;
}

function nextFact() {
    currentFactIndex = (currentFactIndex + 1) % facts.length;
    showFact();
}

function previousFact() {
    currentFactIndex = (currentFactIndex - 1 + facts.length) % facts.length;
    showFact();
}

// Auto-rotate facts
setInterval(nextFact, CAROUSEL_ROTATION_INTERVAL);
