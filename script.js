// Find the button and the body of the website
const themeBtn = document.getElementById('theme-toggle');
const body = document.body;
const icon = themeBtn.querySelector('i'); // Finds the moon/sun icon

// Check if the user visited before and liked dark mode
const currentTheme = localStorage.getItem('theme');
if (currentTheme === 'dark') {
    body.classList.add('dark-mode');
    icon.classList.remove('fa-moon');
    icon.classList.add('fa-sun');
}

// When the user clicks the button, do this magic:
themeBtn.addEventListener('click', () => {
    
    // Switch the dark mode on or off
    body.classList.toggle('dark-mode');
    
    // If dark mode is on, change to a sun icon and save the setting
    if (body.classList.contains('dark-mode')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
        localStorage.setItem('theme', 'dark');
    } else {
        // If light mode is on, change back to a moon icon
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
        localStorage.setItem('theme', 'light');
    }
});