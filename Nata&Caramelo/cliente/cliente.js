const PRODUCTOS = [
    { id: 1, nombre: 'Helado Vainilla', categoria: 'helado', precio: 3500, descripcion: 'Helado de vainilla cremoso', imagen: '/Nata&Caramelo/images/heladoDeVainilla.jpg' },
    { id: 2, nombre: 'Helado Chocolate', categoria: 'helado', precio: 3500, descripcion: 'Helado de chocolate oscuro', imagen: '/Nata&Caramelo/images/HeladoDeChocolate.jpg' },
    { id: 3, nombre: 'Paleta de Fresa', categoria: 'paleta', precio: 4000, descripcion: 'Paleta congelada de fresa', imagen: '/Nata&Caramelo/images/paletaDeFresa.jpeg' },
    { id: 4, nombre: 'Malteadas', categoria: 'batido', precio: 12000, descripcion: 'Batido de helado de tu sabor preferido', imagen: '/Nata&Caramelo/images/malteada.jpeg' },
    { id: 5, nombre: 'Postre Tiramisú', categoria: 'postre', precio: 15000, descripcion: 'Postre italiano tradicional', imagen: '/Nata&Caramelo/images/tiramisu.jpeg' },
    { id: 6, nombre: 'Limonada', categoria: 'bebida', precio: 7000, descripcion: 'Limonada fresca casera', imagen: '/Nata&Caramelo/images/limonada.jpeg' }
];

let CARRITO = JSON.parse(localStorage.getItem('carrito')) || [];
let FILTRO = 'todos';

const ELEMENTOS = {
    btnFiltro: document.querySelector('#btn-filtro'),
    menuFiltro: document.querySelector('#filtro-menu'),
    botonesFiltro: Array.from(document.querySelectorAll('.filtro-btn')),
    inputBusqueda: document.querySelector('#search-productos'),
    gridProductos: document.querySelector('#productos-grid'),
    msgSinProductos: document.querySelector('#sin-productos'),
    btnToggleCarrito: document.querySelector('#btn-carrito-toggle'),
    carritoSidebar: document.querySelector('#carrito-sidebar'),
    carritoOverlay: document.querySelector('#carrito-overlay'),
    listaCarrito: document.querySelector('#carrito-items'),
    contadorCarrito: document.querySelector('#carrito-contador')
};


const existe = el => el && el instanceof HTMLElement;
const esMobil = () => window.innerWidth < 768;
const formatPrecio = n => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n || 0);
const getProducto = id => PRODUCTOS.find(p => p.id === id);


const iniciarFiltros = () => {
    existe(ELEMENTOS.btnFiltro) && ELEMENTOS.btnFiltro.addEventListener('click', () => existe(ELEMENTOS.menuFiltro) && ELEMENTOS.menuFiltro.classList.toggle('active'));
    ELEMENTOS.botonesFiltro.forEach(btn => btn.addEventListener('click', () => {
        ELEMENTOS.botonesFiltro.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        FILTRO = btn.dataset.filtro || 'todos';
        aplicarFiltros();
    }));
    existe(ELEMENTOS.inputBusqueda) && ELEMENTOS.inputBusqueda.addEventListener('input', aplicarFiltros);
};

const aplicarFiltros = () => {
    let lista = PRODUCTOS.filter(p => FILTRO === 'todos' || p.categoria === FILTRO);
    const txt = existe(ELEMENTOS.inputBusqueda) ? ELEMENTOS.inputBusqueda.value.toLowerCase() : '';
    if (txt) lista = lista.filter(p => p.nombre.toLowerCase().includes(txt) || p.descripcion.toLowerCase().includes(txt));
    mostrarProductos(lista);
};

const mostrarProductos = (lista = PRODUCTOS) => {
    if (!existe(ELEMENTOS.gridProductos)) return;
    ELEMENTOS.gridProductos.innerHTML = '';
    if (!lista.length) {
        ELEMENTOS.gridProductos.innerHTML = '<p class="sin-productos">No se encontraron productos</p>';
        return;
    }
    lista.forEach(prod => {
        const art = document.createElement('article');
        art.className = 'producto-card';
        art.innerHTML = `
            <div class="producto-imagen">
                <img src="${prod.imagen}" alt="${prod.nombre}">
            </div>
            <div class="producto-info">
                <div class="producto-categoria">${prod.categoria.toUpperCase()}</div>
                <h3 class="producto-nombre">${prod.nombre}</h3>
                <p class="producto-descripcion">${prod.descripcion}</p>
                <div class="producto-footer">
                    <span class="producto-precio">${formatPrecio(prod.precio)}</span>
                    <button class="btn-agregar" data-action="agregar-carrito" data-id="${prod.id}">➕</button>
                </div>
            </div>
        `;
        ELEMENTOS.gridProductos.appendChild(art);
    });
};


const mostrarCarrito = () => {
    if (!existe(ELEMENTOS.listaCarrito)) return;
    ELEMENTOS.listaCarrito.innerHTML = '';
    if (!CARRITO.length) {
        ELEMENTOS.listaCarrito.innerHTML = '<p class="carrito-vacio">Tu carrito está vacío</p>';
        actualizarResumen();
        return;
    }
    CARRITO.forEach(item => {
        const div = document.createElement('div');
        div.className = 'carrito-item';
        div.innerHTML = `
            <div class="carrito-item-info">
                <div class="carrito-item-nombre">${item.nombre}</div>
                <div class="carrito-item-detalles">${formatPrecio(item.precio)} × ${item.cantidad} = ${formatPrecio(item.precio * item.cantidad)}</div>
            </div>
            <div class="carrito-item-acciones">
                <span class="cantidad-badge">${item.cantidad}</span>
                <button class="btn-eliminar-item" data-action="eliminar-del-carrito" data-id="${item.id}">✕</button>
            </div>
        `;
        ELEMENTOS.listaCarrito.appendChild(div);
    });
    actualizarResumen();
    actualizarContador();
};

const actualizarResumen = () => {
    const subtotal = CARRITO.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    const descuento = Math.floor(subtotal * 0.1);
    const total = subtotal - descuento;
    
    const elSubtotal = document.querySelector('#subtotal');
    const elDescuento = document.querySelector('#descuento');
    const elTotal = document.querySelector('#total');
    const btnPago = document.querySelector('#btn-proceder-pago');
    
    existe(elSubtotal) && (elSubtotal.textContent = formatPrecio(subtotal));
    existe(elDescuento) && (elDescuento.textContent = `-${formatPrecio(descuento)}`);
    existe(elTotal) && (elTotal.textContent = formatPrecio(total));
    existe(btnPago) && (btnPago.disabled = !CARRITO.length);
};

const actualizarContador = () => {
    let total = CARRITO.reduce((t, i) => t + (i.cantidad > 0 ? i.cantidad : 0), 0);
    if (!CARRITO.length || total <= 0) total = 0;
    console.log('CARRITO:', JSON.stringify(CARRITO)); 
    existe(ELEMENTOS.contadorCarrito) && (ELEMENTOS.contadorCarrito.textContent = total);
};
const agregarAlCarrito = (id, cant = 1) => {
    const prod = getProducto(id);
    if (!prod) return;
    const item = CARRITO.find(i => i.id === id);
    if (item) item.cantidad += cant;
    else CARRITO.push({ id: prod.id, nombre: prod.nombre, precio: prod.precio, cantidad: cant });
    guardarCarrito();
    mostrarCarrito();
    if (esMobil()) setTimeout(abrirCarrito, 300);
};

const eliminarDelCarrito = id => {
    CARRITO = CARRITO.filter(i => i.id !== id);
    guardarCarrito();
    mostrarCarrito();
};

const guardarCarrito = () => localStorage.setItem('carrito', JSON.stringify(CARRITO));

const abrirCarrito = () => {
    existe(ELEMENTOS.carritoSidebar) && ELEMENTOS.carritoSidebar.classList.add('active');
    existe(ELEMENTOS.carritoOverlay) && ELEMENTOS.carritoOverlay.classList.add('active');
};

const cerrarCarrito = () => {
    existe(ELEMENTOS.carritoSidebar) && ELEMENTOS.carritoSidebar.classList.remove('active');
    existe(ELEMENTOS.carritoOverlay) && ELEMENTOS.carritoOverlay.classList.remove('active');
};

const toggleCarrito = () => ELEMENTOS.carritoSidebar?.classList.contains('active') ? cerrarCarrito() : abrirCarrito();


document.addEventListener('click', e => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const { action, id } = { action: btn.dataset.action, id: parseInt(btn.dataset.id) || null };
    if (action === 'agregar-carrito' && id) agregarAlCarrito(id);
    if (action === 'eliminar-del-carrito' && id) eliminarDelCarrito(id);
    if (action === 'abrir-carrito') abrirCarrito();
    if (action === 'cerrar-carrito') cerrarCarrito();
});


existe(ELEMENTOS.btnToggleCarrito) && ELEMENTOS.btnToggleCarrito.addEventListener('click', toggleCarrito);
existe(ELEMENTOS.carritoOverlay) && ELEMENTOS.carritoOverlay.addEventListener('click', cerrarCarrito);

const btnContinuar = document.querySelector('#btn-continuar-comprando');
const btnVaciar = document.querySelector('#btn-vaciar-carrito');
const closeCarrito = document.querySelector('.close-carrito');

existe(btnContinuar) && btnContinuar.addEventListener('click', cerrarCarrito);
existe(btnVaciar) && btnVaciar.addEventListener('click', () => {
    if (confirm('¿Estás seguro de que deseas vaciar el carrito?')) {
        CARRITO = [];
        localStorage.removeItem('carrito');
        guardarCarrito();
        mostrarCarrito();
        actualizarContador();
    }
});
existe(closeCarrito) && closeCarrito.addEventListener('click', cerrarCarrito);

document.addEventListener('DOMContentLoaded', () => {
    iniciarFiltros();
    mostrarProductos();
    mostrarCarrito();
});

