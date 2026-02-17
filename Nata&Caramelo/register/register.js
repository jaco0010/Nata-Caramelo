
const FORM = document.querySelector('#registerForm');
const INPUT_NOMBRE = document.querySelector('#nombre');
const INPUT_EMAIL = document.querySelector('#email');
const INPUT_TELEFONO = document.querySelector('#telefono');
const INPUT_PASSWORD = document.querySelector('#password');
const INPUT_CONFIRM = document.querySelector('#confirmPassword');
const CHECKBOX_TERMS = document.querySelector('#terms');


const esEmailValido = email => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);


const esTelefonoValido = tel => tel === '' || /^[\d\s+(),-]{7,}$/.test(tel);


const mostrarError = (input, msg) => {
    input.style.borderColor = '#e74c3c';
    input.title = msg;
};


const limpiarError = input => {
    input.style.borderColor = '';
    input.title = '';
};


const validarForm = () => {
    limpiarError(INPUT_NOMBRE);
    limpiarError(INPUT_EMAIL);
    limpiarError(INPUT_TELEFONO);
    limpiarError(INPUT_PASSWORD);
    limpiarError(INPUT_CONFIRM);

  
    if (!INPUT_NOMBRE.value.trim()) {
        mostrarError(INPUT_NOMBRE, 'El nombre es requerido');
        return false;
    }
    if (INPUT_NOMBRE.value.trim().length < 3) {
        mostrarError(INPUT_NOMBRE, 'Mínimo 3 caracteres');
        return false;
    }


    if (!INPUT_EMAIL.value.trim()) {
        mostrarError(INPUT_EMAIL, 'El correo es requerido');
        return false;
    }
    if (!esEmailValido(INPUT_EMAIL.value)) {
        mostrarError(INPUT_EMAIL, 'Correo inválido');
        return false;
    }


    if (!esTelefonoValido(INPUT_TELEFONO.value)) {
        mostrarError(INPUT_TELEFONO, 'Formato de teléfono inválido');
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

    if (!INPUT_CONFIRM.value) {
        mostrarError(INPUT_CONFIRM, 'Debes confirmar tu contraseña');
        return false;
    }
    if (INPUT_PASSWORD.value !== INPUT_CONFIRM.value) {
        mostrarError(INPUT_CONFIRM, 'Las contraseñas no coinciden');
        return false;
    }

 
    if (!CHECKBOX_TERMS.checked) {
        alert('Debes aceptar los términos y condiciones');
        return false;
    }

    return true;
};


const esEmailUnico = email => {
    const usuariosGuardados = JSON.parse(localStorage.getItem('usuarios')) || [];
    return !usuariosGuardados.some(u => u.email === email);
};


const manejarRegistro = e => {
    e.preventDefault();

    if (!validarForm()) return;

   
    if (!esEmailUnico(INPUT_EMAIL.value)) {
        mostrarError(INPUT_EMAIL, 'Este correo ya está registrado');
        return;
    }

   
    const nuevoUsuario = {
        id: Date.now(),
        nombre: INPUT_NOMBRE.value,
        email: INPUT_EMAIL.value,
        telefono: INPUT_TELEFONO.value,
        fechaRegistro: new Date().toISOString()
    };

   
    let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    usuarios.push(nuevoUsuario);
    localStorage.setItem('usuarios', JSON.stringify(usuarios));

   
    localStorage.setItem('usuario_actual', JSON.stringify(nuevoUsuario));

 
    alert('¡Cuenta creada exitosamente! Redirigiendo al login...');
    window.location.href = '../login/login.html';
};


INPUT_NOMBRE.addEventListener('input', () => limpiarError(INPUT_NOMBRE));
INPUT_EMAIL.addEventListener('input', () => limpiarError(INPUT_EMAIL));
INPUT_TELEFONO.addEventListener('input', () => limpiarError(INPUT_TELEFONO));
INPUT_PASSWORD.addEventListener('input', () => limpiarError(INPUT_PASSWORD));
INPUT_CONFIRM.addEventListener('input', () => limpiarError(INPUT_CONFIRM));


FORM.addEventListener('submit', manejarRegistro);

document.addEventListener('DOMContentLoaded', () => {
    console.log('✅ Página de registro lista');
});