document.addEventListener('DOMContentLoaded', () => {
    const listaCarrito = document.getElementById('lista-carrito');
    const totalPago = document.getElementById('total-pago');
    const formPago = document.getElementById('form-pago');
    const mensajePago = document.getElementById('mensaje-pago');

    
    let carrito = [];
    try {
        carrito = JSON.parse(localStorage.getItem('carrito') || '[]');
    } catch (err) {
        carrito = [];
    }

   
    let total = 0;
    listaCarrito.innerHTML = '';
    if (!carrito.length) {
        listaCarrito.innerHTML = '<li>Tu carrito está vacío</li>';
        totalPago.textContent = 'Total: $0';
    } else {
        carrito.forEach(item => {
            const li = document.createElement('li');
            li.textContent = `${item.nombre} × ${item.cantidad} = $${item.precio * item.cantidad}`;
            listaCarrito.appendChild(li);
            total += item.precio * item.cantidad;
        });
        totalPago.textContent = `Total: $${total}`;
    }

    formPago.addEventListener('submit', function(e) {
        e.preventDefault();
        mensajePago.textContent = '';
        const nombre = formPago.nombre.value.trim();
        const direccion = formPago.direccion.value.trim();
        const metodo = formPago.metodo.value.trim();
        if (!nombre || !direccion || !metodo) {
            mensajePago.textContent = 'Por favor completa todos los campos.';
            mensajePago.style.color = '#FF6B6B';
            return;
        }
        if (!carrito.length) {
            mensajePago.textContent = 'No hay productos en el carrito.';
            mensajePago.style.color = '#FF6B6B';
            return;
        }
        mensajePago.textContent = '¡Pago realizado con éxito! Gracias por tu compra.';
        mensajePago.style.color = '#2fbf4f';
        localStorage.removeItem('carrito');
        setTimeout(() => {
            window.location.href = '../cliente/cliente.html';
        }, 1500);
    });
});
