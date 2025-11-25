// ===== CALCULADORA DE HUELLA DE CARBONO =====
function calcularHuella() {
    const km = parseFloat(document.getElementById('transporte').value) || 0;
    const horas = parseFloat(document.getElementById('electricidad').value) || 0;
    const carne = parseInt(document.getElementById('carne').value) || 0;
    
    const co2Transporte = km * CO2_FACTOR_TRANSPORTE;
    const co2Electricidad = horas * CO2_FACTOR_ELECTRICIDAD;
    const co2Carne = carne * CO2_FACTOR_CARNE;
    
    const totalCO2 = (co2Transporte + co2Electricidad + co2Carne).toFixed(2);
    
    document.getElementById('co2-value').textContent = `${totalCO2} kg CO₂`;
    
    let recomendacion = "";
    if (totalCO2 < 5) {
        recomendacion = "¡Excelente! Tu huella de carbono es baja. Sigue así y anima a otros a hacer lo mismo.";
    } else if (totalCO2 < 10) {
        recomendacion = "Tu huella es moderada. Considera usar más transporte público o reducir el consumo de carne.";
    } else {
        recomendacion = "Tu huella es alta. Te recomendamos revisar tus hábitos de transporte y consumo para reducir tu impacto.";
    }
    
    document.getElementById('recomendacion').textContent = recomendacion;
    document.getElementById('resultado').classList.add('show');
    
    // Guardar y actualizar comparador
    localStorage.setItem('lastCO2', totalCO2);
    displayComparison();
    
    // Desbloquear logro
    unlockAchievement('first-calc');
}

// ===== COMPARADOR DE HUELLA DE CARBONO =====
function displayComparison() {
    const chart = document.getElementById('comparison-chart');
    const userCO2 = parseFloat(localStorage.getItem('lastCO2') || '8.5');
    const avgWorld = 10.5;
    const avgCountry = 7.8;
    const optimal = 2.5;

    const maxValue = Math.max(userCO2, avgWorld, avgCountry, optimal);
    
    chart.innerHTML = `
        <div class="bar-container">
            <div class="bar" style="height: ${(optimal/maxValue)*180}px">
                <div class="bar-value">${optimal} kg</div>
            </div>
            <div class="bar-label">Óptimo</div>
        </div>
        <div class="bar-container">
            <div class="bar" style="height: ${(avgCountry/maxValue)*180}px">
                <div class="bar-value">${avgCountry} kg</div>
            </div>
            <div class="bar-label">Promedio País</div>
        </div>
        <div class="bar-container">
            <div class="bar yours" style="height: ${(userCO2/maxValue)*180}px">
                <div class="bar-value">${userCO2} kg</div>
            </div>
            <div class="bar-label">Tu Huella</div>
        </div>
        <div class="bar-container">
            <div class="bar" style="height: ${(avgWorld/maxValue)*180}px">
                <div class="bar-value">${avgWorld} kg</div>
            </div>
            <div class="bar-label">Promedio Mundial</div>
        </div>
    `;
}
