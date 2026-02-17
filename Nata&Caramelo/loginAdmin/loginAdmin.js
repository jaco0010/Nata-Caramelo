document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('.login-form');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const message = document.getElementById('login-message');

    function showMessage(text, type = 'error') {
        message.textContent = text;
        message.className = 'form-message ' + (type === 'success' ? 'success' : 'error');
    }

    function clearMessage() {
        message.textContent = '';
        message.className = 'form-message';
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        clearMessage();

        const email = emailInput.value.trim().toLowerCase();
        const password = passwordInput.value;

        if (!email || !password) {
            showMessage('Por favor completa todos los campos.');
            return;
        }
        if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) {
            showMessage('Correo electrónico inválido.');
            return;
        }
        if (password.length < 6) {
            showMessage('La contraseña debe tener al menos 6 caracteres.');
            return;
        }

        
        try {
            const admins = JSON.parse(localStorage.getItem('natacaramelo_admins') || '[]');
            const admin = admins.find(a => a.email === email && a.password === password);

            if (!admin) {
                showMessage('Credenciales incorrectas o usuario no existe.');
                return;
            }

            showMessage('¡Bienvenido, ' + admin.name + '!', 'success');
            setTimeout(() => {
                window.location.href = '../admin/admin.html';
            }, 1200);

        } catch (err) {
            showMessage('Error al verificar credenciales.');
        }
    });
});