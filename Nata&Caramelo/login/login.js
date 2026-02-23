const FORM = document.querySelector('.login-form');
const INPUT_EMAIL = document.querySelector('#email');
const INPUT_PASSWORD = document.querySelector('#password');
const MESSAGE = document.createElement('div');
MESSAGE.className = 'form-message';
FORM.appendChild(MESSAGE);

const esEmailValido = email => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const mostrarError = (input, msg) => {
    input.style.borderColor = '#e74c3c';
    input.title = msg;
    MESSAGE.textContent = msg;
    MESSAGE.className = 'form-message error';
};

const mostrarSuccess = msg => {
    MESSAGE.textContent = msg;
    MESSAGE.className = 'form-message success';
};

const limpiarError = input => {
    input.style.borderColor = '';
    input.title = '';
    MESSAGE.textContent = '';
    MESSAGE.className = 'form-message';
};

const validarForm = () => {
    limpiarError(INPUT_EMAIL);
    limpiarError(INPUT_PASSWORD);

    if (!INPUT_EMAIL.value.trim()) {
        mostrarError(INPUT_EMAIL, 'El correo es requerido');
        return false;
    }
    if (!esEmailValido(INPUT_EMAIL.value)) {
        mostrarError(INPUT_EMAIL, 'Correo inválido');
        return false;
    }
    if (!INPUT_PASSWORD.value) {
        mostrarError(INPUT_PASSWORD, 'La contraseña es requerida');
        return false;
    }
    if (INPUT_PASSWORD.value.length < 6) {
        mostrarError(INPUT_PASSWORD, 'Mínimo 6 caracteres');
        return false;
    }
    return true;
};


const guardarCredenciales = () => {
    if (CHECKBOX_RECUERDA.checked) {
        localStorage.setItem('user_email', INPUT_EMAIL.value);
        localStorage.setItem('user_recordar', 'true');
    } else {
        localStorage.removeItem('user_email');
        localStorage.removeItem('user_recordar');
    }
};


const cargarCredenciales = () => {
    const email = localStorage.getItem('user_email');
    if (email) {
        INPUT_EMAIL.value = email;
        CHECKBOX_RECUERDA.checked = true;
    }
};


const manejarLogin = e => {
    e.preventDefault();
    if (!validarForm()) return;

    const email = INPUT_EMAIL.value.trim().toLowerCase();
    const password = INPUT_PASSWORD.value;
    let users = [];
    try {
        users = JSON.parse(localStorage.getItem('usuarios') || '[]');
        console.log(users)
    } catch (err) {
        users = [];
    }
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
        mostrarError(INPUT_EMAIL, 'Credenciales incorrectas o usuario no existe');
        console.log(users)
        return;
    } 
    mostrarSuccess('¡Bienvenido, ' + user.nombre + '!');
    setTimeout(() => {
        window.location.href = '../cliente/cliente.html';
    }, 1200);
};




const manejarForgot = e => {
    e.preventDefault();
    alert('Enviaremos un email de recuperación a tu correo registrado.');
};


const manejarSignup = e => {
    e.preventDefault();
    window.location.href = '../register/register.html';
};


FORM.addEventListener('submit', manejarLogin);
BTN_FORGOT.addEventListener('click', manejarForgot);
BTN_SIGNUP.addEventListener('click', manejarSignup);


INPUT_EMAIL.addEventListener('input', () => limpiarError(INPUT_EMAIL));
INPUT_PASSWORD.addEventListener('input', () => limpiarError(INPUT_PASSWORD));


document.addEventListener('DOMContentLoaded', cargarCredenciales);