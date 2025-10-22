document.addEventListener('DOMContentLoaded', () => {
    const loginFormContainer = document.getElementById('login-form-container');
    const profileContainer = document.getElementById('profile-container');
    const loginForm = document.getElementById('login-form');
    const errorMessage = document.getElementById('error-message');
    const logoutButton = document.getElementById('logout-button');
    const welcomeMessage = document.getElementById('welcome-message');
    const userEmailSpan = document.getElementById('user-email');
    const escapingImage = document.getElementById('escaping-image');
    const escapeSound = document.getElementById('escape-sound'); // Музыка
    
    let users = [];
    
    fetch('user.json')
        .then(response => response.json())
        .then(data => {
            users = data;
            checkLocalStorage();
        })
        .catch(error => {
            console.error(error);
            errorMessage.textContent = 'Ошибка';
        });

    function checkLocalStorage() {
        const loggedInUser = localStorage.getItem('loggedInUser');
        if (loggedInUser) {
            const user = JSON.parse(loggedInUser);
            showProfile(user);
        }
    }

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        errorMessage.textContent = '';

        const usernameInput = document.getElementById('username').value.trim();
        const passwordInput = document.getElementById('password').value.trim();

        const user = users.find(u => u.username === usernameInput && u.password === passwordInput);

        if (user) {
            localStorage.setItem('loggedInUser', JSON.stringify(user));
            showProfile(user);
        } else {
            errorMessage.textContent = 'Неверно';
        }
    });

    function showProfile(user) {
        welcomeMessage.textContent = `Привет, ${user.name}!`;
        userEmailSpan.textContent = user.email;
        
        loginFormContainer.style.display = 'none';
        profileContainer.style.display = 'block';
    }

    logoutButton.addEventListener('click', () => {
        localStorage.removeItem('loggedInUser');









// ----------------------------------------------------------------
        // Дополнительно: останавливаем музыку при выходе
        escapeSound.pause(); 
        
        loginFormContainer.style.display = 'block';
        profileContainer.style.display = 'none';
        
        loginForm.reset();
        errorMessage.textContent = '';
    });


// Логика "ускользающей" картинки (Escaping Image Logic)

    let isImageHovered = false; 

    // Запуск музыки при наведении
    escapingImage.addEventListener('mouseover', () => {
        if (!isImageHovered) {
            escapeSound.currentTime = 0;
            escapeSound.play().catch(error => {
                 console.warn("Музыка не смогла начаться автоматически.", error);
            });
            isImageHovered = true;
        }
    });

    profileContainer.addEventListener('mousemove', (e) => {
        const imageRect = escapingImage.getBoundingClientRect();
        
        const centerX = imageRect.left + imageRect.width / 2;
        const centerY = imageRect.top + imageRect.height / 2;
        
        const deltaX = e.clientX - centerX;
        const deltaY = e.clientY - centerY;
        
        const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
        
        const maxEscapeDistance = 500;
        const triggerRadius = 200;

        if (distance < triggerRadius) {
            const escapeStrength = (triggerRadius - distance) / triggerRadius;
            
            const translateX = (-deltaX / distance) * maxEscapeDistance * escapeStrength;
            const translateY = (-deltaY / distance) * maxEscapeDistance * escapeStrength;
            
            escapingImage.style.transform = `translate(${translateX}px, ${translateY}px)`;
        } else {
            escapingImage.style.transform = 'translate(0, 0)';
        }
    });
// ----------------------------------------------------------------
});