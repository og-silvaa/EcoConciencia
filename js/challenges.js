// ===== DESAFÍOS SEMANALES =====
function markDayComplete() {
    const currentDays = parseInt(localStorage.getItem('challengeDays') || '0');
    if (currentDays < 7) {
        const newDays = currentDays + 1;
        localStorage.setItem('challengeDays', newDays);
        updateChallengeProgress(newDays);
        
        if (newDays === 7) {
            unlockAchievement('week-challenge');
            setTimeout(() => {
                alert('🎉 ¡Felicidades! Has completado el desafío semanal. ¡Has desbloqueado un nuevo logro!');
            }, 500);
        }
    }
}

function updateChallengeProgress(days) {
    const percentage = (days / 7) * 100;
    document.getElementById('challenge-progress').style.width = percentage + '%';
    document.getElementById('days-completed').textContent = days;
}

// ===== SISTEMA DE LOGROS =====
const achievements = [
    { id: 'first-calc', name: 'Primer Paso', description: 'Calculaste tu huella de carbono', icon: '🌱', unlocked: false },
    { id: 'quiz-master', name: 'Experto Ambiental', description: 'Completaste el quiz con 100%', icon: '🎓', unlocked: false },
    { id: 'week-challenge', name: 'Guerrero Verde', description: 'Completaste un desafío semanal', icon: '🏆', unlocked: false },
    { id: 'eco-warrior', name: 'Eco Guerrero', description: 'Acumulaste 30 días de actividad', icon: '⭐', unlocked: false },
    { id: 'share-master', name: 'Embajador Verde', description: 'Compartiste en redes sociales', icon: '📢', unlocked: false },
    { id: 'all-sections', name: 'Explorador Completo', description: 'Visitaste todas las secciones', icon: '🌍', unlocked: false }
];

function loadAchievements() {
    const saved = localStorage.getItem('achievements');
    if (saved) {
        const savedIds = JSON.parse(saved);
        achievements.forEach(ach => {
            if (savedIds.includes(ach.id)) {
                ach.unlocked = true;
            }
        });
    }
}

function unlockAchievement(achievementId) {
    const achievement = achievements.find(a => a.id === achievementId);
    if (achievement && !achievement.unlocked) {
        achievement.unlocked = true;
        const unlockedIds = achievements.filter(a => a.unlocked).map(a => a.id);
        localStorage.setItem('achievements', JSON.stringify(unlockedIds));
        displayAchievements();
    }
}

function displayAchievements() {
    const container = document.getElementById('achievements-container');
    container.innerHTML = '';
    
    achievements.forEach(ach => {
        const badge = document.createElement('div');
        badge.className = 'achievement-badge' + (ach.unlocked ? '' : ' locked');
        badge.innerHTML = `
            <div class="achievement-icon">${ach.unlocked ? ach.icon : '🔒'}</div>
            <div class="achievement-name">${ach.name}</div>
            <div class="achievement-description">${ach.description}</div>
        `;
        container.appendChild(badge);
    });
}
