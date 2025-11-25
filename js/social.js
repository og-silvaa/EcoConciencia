// ===== COMPARTIR EN REDES SOCIALES =====
function shareOnTwitter() {
    const co2 = localStorage.getItem('lastCO2') || '0';
    const text = `¡Acabo de calcular mi huella de carbono en Eco Conciencia! Mi huella diaria es de ${co2} kg CO₂. ¿Cuál es la tuya?`;
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`, '_blank');
    unlockAchievement('share-master');
}

function shareOnFacebook() {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, '_blank');
    unlockAchievement('share-master');
}

function shareOnWhatsApp() {
    const co2 = localStorage.getItem('lastCO2') || '0';
    const text = `¡Acabo de calcular mi huella de carbono! Mi huella diaria es de ${co2} kg CO₂. Calcúlalo tú también en Eco Conciencia.`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
    unlockAchievement('share-master');
}

// ===== CONTADOR DE IMPACTO COMUNITARIO =====
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = Math.floor(target).toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start).toLocaleString();
        }
    }, 16);
}

function updateImpactCounters() {
    const trees = 15847 + Math.floor(Math.random() * 100);
    const co2Saved = 234567 + Math.floor(Math.random() * 1000);
    const users = 8932 + Math.floor(Math.random() * 50);
    const challenges = 3421 + Math.floor(Math.random() * 20);

    animateCounter(document.getElementById('trees-planted'), trees);
    animateCounter(document.getElementById('co2-saved'), co2Saved);
    animateCounter(document.getElementById('users-active'), users);
    animateCounter(document.getElementById('challenges-completed'), challenges);
}

// ===== TESTIMONIOS SLIDER =====
let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial');

function showTestimonial(index) {
    testimonials.forEach((t, i) => {
        t.classList.toggle('active', i === index);
    });
}

function nextTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
}

function previousTestimonial() {
    currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
    showTestimonial(currentTestimonial);
}

// Auto-rotate testimonials
setInterval(nextTestimonial, 8000);

// ===== NEWSLETTER =====
function submitNewsletter(event) {
    event.preventDefault();
    const name = document.getElementById('newsletter-name').value;
    const email = document.getElementById('newsletter-email').value;

    alert(`¡Gracias por suscribirte, ${name}! Te enviaremos consejos ecológicos a ${email}`);
    
    document.getElementById('newsletter-name').value = '';
    document.getElementById('newsletter-email').value = '';
    document.getElementById('newsletter-message').value = '';
}
