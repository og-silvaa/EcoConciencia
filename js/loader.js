// Cargador de módulos HTML
async function loadHTMLModule(file, containerId) {
    try {
        const response = await fetch(`html/${file}.html`);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const html = await response.text();
        document.getElementById(containerId).innerHTML += html;
    } catch (error) {
        console.error(`Error cargando módulo ${file}:`, error);
    }
}

// Cargar todos los módulos cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', async () => {
    const modules = [
        'inicio',
        'consejos',
        'calculadora',
        'quiz',
        'datos',
        'desafios',
        'logros',
        'comparador',
        'recursos',
        'impacto',
        'galeria',
        'calendario',
        'testimonios',
        'newsletter'
    ];

    const mainContainer = document.getElementById('main-content');
    
    // Cargar todos los módulos en secuencia
    for (const module of modules) {
        await loadHTMLModule(module, 'main-content');
    }
    
    // Inicializar funciones después de cargar todos los módulos
    if (typeof initQuiz === 'function') initQuiz();
    if (typeof displayAchievements === 'function') displayAchievements();
    if (typeof updateChallengeProgress === 'function') {
        const savedDays = parseInt(localStorage.getItem('challengeDays') || '0');
        updateChallengeProgress(savedDays);
    }
    if (typeof displayComparison === 'function') displayComparison();
    if (typeof updateImpactCounters === 'function') updateImpactCounters();
});
