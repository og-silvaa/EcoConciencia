// ===== CONFIGURACIÓN GLOBAL =====
const CAROUSEL_ROTATION_INTERVAL = 5000;
const CO2_FACTOR_TRANSPORTE = 0.21;
const CO2_FACTOR_ELECTRICIDAD = 0.1;
const CO2_FACTOR_CARNE = 2.5;

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', () => {
    initQuiz();
    loadAchievements();
    displayAchievements();
    displayComparison();
    updateImpactCounters();
    
    // Cargar progreso del desafío
    const savedDays = parseInt(localStorage.getItem('challengeDays') || '0');
    updateChallengeProgress(savedDays);
    
    // Cargar preferencia de modo oscuro
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark-mode');
    }
    
    // Establecer año dinámico en copyright
    document.getElementById('copyright').textContent = `© ${new Date().getFullYear()} - Hecho con amor por el planeta`;
});

// ===== NAVEGACIÓN SMOOTH SCROLL =====
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        targetElement.scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// ===== NAVEGACIÓN STICKY EN LA PARTE INFERIOR =====
const nav = document.querySelector('nav');
let navOriginalTop = 0;

window.addEventListener('load', () => {
    navOriginalTop = nav.offsetTop + nav.offsetHeight;
});

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > navOriginalTop) {
        nav.classList.add('sticky');
    } else {
        nav.classList.remove('sticky');
    }
});

// ===== MODO OSCURO =====
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDark);
}
