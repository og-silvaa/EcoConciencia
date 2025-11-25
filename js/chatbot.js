// ===== CHATBOT =====
function toggleChatbot() {
    const chatbot = document.getElementById('chatbot-window');
    chatbot.classList.toggle('active');
}

const chatbotResponses = {
    'reciclar': '♻️ Para reciclar correctamente, separa tus residuos en: plástico, vidrio, papel/cartón, y orgánicos. Limpia los envases antes de reciclarlos.',
    'agua': '💧 Para ahorrar agua: cierra el grifo mientras te cepillas los dientes, toma duchas cortas (5 min), repara fugas, y recolecta agua de lluvia.',
    'energia': '⚡ Para ahorrar energía: usa bombillas LED, desconecta aparatos que no uses, aprovecha la luz natural, y ajusta el termostato.',
    'transporte': '🚲 Usa transporte sostenible: bicicleta, caminata, transporte público, o vehículos eléctricos. El coche compartido también ayuda.',
    'plastico': '🌊 Reduce el plástico: usa bolsas reutilizables, botellas rellenables, evita pajitas de plástico, y compra productos con menos empaque.',
    'compost': '🌿 El compostaje convierte residuos orgánicos en abono. Usa restos de frutas, verduras, cáscaras de huevo, y hojas secas.',
    'arboles': '🌳 Plantar árboles ayuda a absorber CO₂, produce oxígeno, y crea hábitats para la fauna. Un árbol absorbe 22 kg de CO₂ al año.',
    'default': '🌿 Puedo ayudarte con preguntas sobre: reciclaje, ahorro de agua, ahorro de energía, transporte sostenible, reducción de plástico, compostaje, y plantación de árboles. ¿Sobre qué te gustaría saber más?'
};

function sendChatMessage() {
    const input = document.getElementById('chatbot-input');
    const message = input.value.trim().toLowerCase();
    
    if (!message) return;

    const messagesContainer = document.getElementById('chatbot-messages');
    messagesContainer.innerHTML += `
        <div class="chat-message user">
            <div class="message-bubble">${input.value}</div>
        </div>
    `;

    let response = chatbotResponses['default'];
    for (const [key, value] of Object.entries(chatbotResponses)) {
        if (message.includes(key)) {
            response = value;
            break;
        }
    }

    setTimeout(() => {
        messagesContainer.innerHTML += `
            <div class="chat-message bot">
                <div class="message-bubble">${response}</div>
            </div>
        `;
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }, 500);

    input.value = '';
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}
