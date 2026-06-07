// ============ DARK MODE FUNCTIONALITY ============

function initDarkMode() {
    const isDark = localStorage.getItem('darkMode') === 'true';
    const darkModeToggle = document.getElementById('darkModeToggle');
    
    if (isDark) {
        document.body.classList.add('dark-mode');
        if (darkModeToggle) {
            darkModeToggle.innerHTML = '<i class="fas fa-sun text-yellow-400 text-lg"></i>';
            darkModeToggle.classList.add('bg-gray-700');
            darkModeToggle.classList.remove('bg-gray-100');
        }
    } else {
        document.body.classList.remove('dark-mode');
        if (darkModeToggle) {
            darkModeToggle.innerHTML = '<i class="fas fa-moon text-gray-700 text-lg"></i>';
            darkModeToggle.classList.remove('bg-gray-700');
            darkModeToggle.classList.add('bg-gray-100');
        }
    }
}

function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDark);
    
    const toggleBtn = document.getElementById('darkModeToggle');
    if (isDark) {
        toggleBtn.innerHTML = '<i class="fas fa-sun text-yellow-400 text-lg"></i>';
        toggleBtn.classList.add('bg-gray-700');
        toggleBtn.classList.remove('bg-gray-100');
    } else {
        toggleBtn.innerHTML = '<i class="fas fa-moon text-gray-700 text-lg"></i>';
        toggleBtn.classList.remove('bg-gray-700');
        toggleBtn.classList.add('bg-gray-100');
    }
}

// Apply dark mode to all pages when loaded
document.addEventListener('DOMContentLoaded', function() {
    initDarkMode();
    
    const darkModeToggle = document.getElementById('darkModeToggle');
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', toggleDarkMode);
    }
});