document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const loginError = document.getElementById('loginError');
    const loginHints = document.getElementById('loginHints');

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();
        if (username === 'mar' && password === '0108') {
            window.location.href = 'html/inicio.html';
        } else {
            loginError.textContent = 'Usuario o contraseña incorrectos.';
            loginHints.textContent = 'Si eres tú, deberías saber las credenciales.';
        }
    });

    window.showHint = function(type) {
        if(type === 'user') {
            loginHints.textContent = 'Usuario: Es tu apodo';
        } else if(type === 'pass') {
            loginHints.textContent = 'Contraseña: La fecha del inicio de nuestra hermandad';
        }
    };
    window.hideHint = function() {
        loginHints.textContent = '';
    };
});
