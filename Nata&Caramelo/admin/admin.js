
let PRODUCTOS = [
    { id: 1, nombre: 'Helado Vainilla', categoria: 'helado', precio: 3500, descripcion: 'Helado de vainilla' },
    { id: 2, nombre: 'Helado Chocolate', categoria: 'helado', precio: 3500, descripcion: 'Helado de chocolate' },
    { id: 3, nombre: 'Paleta de Fresa', categoria: 'paleta', precio: 4000, descripcion: 'Paleta de fresa' },
    { id: 4, nombre: 'Malteadas', categoria: 'batido', precio: 12000, descripcion: 'Batido de helado' },
    { id: 5, nombre: 'Postre Tiramisú', categoria: 'postre', precio: 15000, descripcion: 'Postre italiano' },
    { id: 6, nombre: 'Limonada', categoria: 'bebida', precio: 7000, descripcion: 'Limonada fresca' }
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
        existe(ELEMENTOS.msgSinProductos) && (ELEMENTOS.msgSinProductos.style.display = 'block');
        return;
    }
    existe(ELEMENTOS.msgSinProductos) && (ELEMENTOS.msgSinProductos.style.display = 'none');
    lista.forEach(p => {
        const div = document.createElement('div');
        div.className = 'producto-card';
        div.innerHTML = `<h4>${p.nombre}</h4><p>${formatPrecio(p.precio)}</p><p>${p.descripcion}</p><button data-action="agregar-carrito" data-id="${p.id}">Agregar</button>`;
        ELEMENTOS.gridProductos.appendChild(div);
    });
};

const mostrarCarrito = () => {
    if (!existe(ELEMENTOS.listaCarrito)) return;
    ELEMENTOS.listaCarrito.innerHTML = '';
    if (!CARRITO.length) {
        ELEMENTOS.listaCarrito.innerHTML = '<p>Tu carrito está vacío</p>';
        return;
    }
    CARRITO.forEach(item => {
        const div = document.createElement('div');
        div.className = 'carrito-item';
        div.innerHTML = `<strong>${item.nombre}</strong> ${formatPrecio(item.precio)} ×${item.cantidad} <button data-action="eliminar-del-carrito" data-id="${item.id}">✕</button>`;
        ELEMENTOS.listaCarrito.appendChild(div);
    });
    actualizarContador();
};

const actualizarContador = () => {
    existe(ELEMENTOS.contadorCarrito) && (ELEMENTOS.contadorCarrito.textContent = CARRITO.reduce((t, i) => t + i.cantidad, 0));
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

document.addEventListener('DOMContentLoaded', () => {
    iniciarFiltros();
    mostrarProductos();
    mostrarCarrito();
    iniciarPanelAdmin();
    iniciarTabs();
});


const iniciarTabs = () => {
    const navBtns = Array.from(document.querySelectorAll('.nav-btn'));
    const tabs = Array.from(document.querySelectorAll('.tab-content'));
    const pageTitle = document.querySelector('#page-title');
    if (!navBtns.length || !tabs.length) return;
    navBtns.forEach(btn => btn.addEventListener('click', () => {
        navBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const target = btn.dataset.tab;
        tabs.forEach(t => t.id === target ? t.classList.add('active') : t.classList.remove('active'));
        if (pageTitle) pageTitle.textContent = btn.textContent.trim();
    }));
};


const guardarProductosEnStorage = () => localStorage.setItem('productos', JSON.stringify(PRODUCTOS));
const cargarProductosDesdeStorage = () => {
    try {
        const raw = localStorage.getItem('productos');
        console.debug('cargarProductosDesdeStorage raw:', raw);
        if (raw) {
            const parsed = JSON.parse(raw);
            console.debug('cargarProductosDesdeStorage parsed:', parsed);
            if (Array.isArray(parsed) && parsed.length) PRODUCTOS = parsed;
        }
    } catch (e) {
        console.warn('No se pudo cargar productos desde storage', e);
    }
};

const renderTablaProductos = () => {
    const tbody = document.querySelector('#tbody-productos');
    const totalEl = document.querySelector('#total-productos');
    if (!tbody) return;
    console.debug('renderTablaProductos - PRODUCTOS:', PRODUCTOS);
    tbody.innerHTML = '';
    PRODUCTOS.forEach(p => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${p.nombre}</td>
            <td>${p.categoria}</td>
            <td>${formatPrecio(p.precio)}</td>
            <td>${p.stock ?? '-'}</td>
            <td><button class="btn-editar" data-id="${p.id}">Editar</button> <button class="btn-eliminar" data-id="${p.id}">Eliminar</button></td>
        `;
        tbody.appendChild(tr);
    });
    if (totalEl) totalEl.textContent = PRODUCTOS.length;
};

const renderTablaPrecios = () => {
    const tbody = document.querySelector('#tbody-precios');
    if (!tbody) return;
    tbody.innerHTML = '';
    PRODUCTOS.forEach(p => {
        const tr = document.createElement('tr');
        tr.dataset.id = p.id;
        tr.innerHTML = `
            <td>${p.nombre}</td>
            <td class="precio-actual">${formatPrecio(p.precio)}</td>
            <td><input type="number" class="input-nuevo-precio" data-id="${p.id}" value="${p.precio ?? 0}" min="0"></td>
            <td class="porc-cambio">0%</td>
            <td><button class="btn-guardar-precio" data-id="${p.id}">Guardar</button></td>
        `;
        tbody.appendChild(tr);
    });
};

const renderTablaInventario = () => {
    const tbody = document.querySelector('#tbody-inventario');
    if (!tbody) return;
    tbody.innerHTML = '';
    PRODUCTOS.forEach(p => {
        const stock = typeof p.stock === 'number' ? p.stock : 0;
        const tr = document.createElement('tr');
        tr.dataset.id = p.id;
        tr.innerHTML = `
            <td>${p.nombre}</td>
            <td class="stock-actual">${stock}</td>
            <td><input type="number" class="input-nuevo-stock" data-id="${p.id}" value="${stock}" min="0"></td>
            <td class="estado">${stock > 0 ? 'Disponible' : 'Agotado'}</td>
            <td><button class="btn-guardar-stock" data-id="${p.id}">Guardar</button></td>
        `;
        tbody.appendChild(tr);
    });
};

const iniciarPanelAdmin = () => {
    cargarProductosDesdeStorage();
    renderTablaProductos();
    renderTablaPrecios();
    renderTablaInventario();

    const form = document.querySelector('#form-agregar-producto');
    if (form) {
        form.addEventListener('submit', e => {
            e.preventDefault();
            const nombre = document.querySelector('#nombre-producto')?.value?.trim();
            const categoria = document.querySelector('#categoria-producto')?.value;
            const precio = parseInt(document.querySelector('#precio-producto')?.value || 0, 10);
            const stock = parseInt(document.querySelector('#cantidad-producto')?.value || 0, 10);
            const descripcion = document.querySelector('#descripcion-producto')?.value?.trim() || '';
            let imagen = document.querySelector('#imagen-producto')?.value?.trim() || '';
            // normalize image path to be relative from admin (../images/filename)
            if (imagen) {
                if (imagen.startsWith('/Nata&Caramelo/images/')) imagen = imagen.replace('/Nata&Caramelo/images/', '../images/');
                else if (imagen.startsWith('Nata&Caramelo/images/')) imagen = '../' + imagen.replace('Nata&Caramelo/images/', 'images/');
                else if (imagen.startsWith('/images/')) imagen = imagen.replace('/images/', '../images/');
                else if (imagen.startsWith('images/')) imagen = '../' + imagen;
                else if (!imagen.includes('/')) imagen = '../images/' + imagen; // filename only
            }

            if (!nombre || !categoria || isNaN(precio)) {
                alert('Por favor completa los campos obligatorios.');
                return;
            }

            const nuevoId = PRODUCTOS.reduce((m, p) => Math.max(m, p.id || 0), 0) + 1;
            const nuevo = { id: nuevoId, nombre, categoria, precio, descripcion, stock, imagen };
            console.debug('Agregar producto - nuevo:', nuevo);
            PRODUCTOS.push(nuevo);
            console.debug('Productos después de push:', PRODUCTOS);
            guardarProductosEnStorage();
            renderTablaProductos();
            renderTablaPrecios();
            renderTablaInventario();
            mostrarProductos(); 
            form.reset();
            alert('Producto agregado correctamente.');
        });
    }

    
    document.addEventListener('click', ev => {
        const btn = ev.target.closest('.btn-eliminar, .btn-editar');
        if (!btn) return;
        const id = parseInt(btn.dataset.id, 10);
        if (btn.classList.contains('btn-eliminar')) {
            if (!confirm('¿Eliminar este producto?')) return;
            PRODUCTOS = PRODUCTOS.filter(p => p.id !== id);
            guardarProductosEnStorage();
            renderTablaProductos();
            mostrarProductos();
        }
     
        if (btn.classList.contains('btn-editar')) {
            const prod = PRODUCTOS.find(p => p.id === id);
            if (!prod) return;
            const nuevoNombre = prompt('Nuevo nombre:', prod.nombre) || prod.nombre;
            const nuevoPrecio = parseInt(prompt('Nuevo precio (COP):', prod.precio) || prod.precio, 10);
            prod.nombre = nuevoNombre;
            if (!isNaN(nuevoPrecio)) prod.precio = nuevoPrecio;
            guardarProductosEnStorage();
            renderTablaProductos();
            renderTablaPrecios();
            renderTablaInventario();
            mostrarProductos();
        }
    });

    document.addEventListener('input', e => {
        if (e.target.matches('.input-nuevo-precio')) {
            const id = parseInt(e.target.dataset.id, 10);
            const row = e.target.closest('tr');
            const orig = PRODUCTOS.find(p => p.id === id)?.precio ?? 0;
            const nuevo = parseInt(e.target.value || 0, 10);
            const porcCell = row?.querySelector('.porc-cambio');
            if (porcCell) {
                const porc = orig ? Math.round(((nuevo - orig) / orig) * 100) : 0;
                porcCell.textContent = `${porc}%`;
            }
        }
        if (e.target.matches('.input-nuevo-stock')) {
            const row = e.target.closest('tr');
            const estadoCell = row?.querySelector('.estado');
            const val = parseInt(e.target.value || 0, 10);
            if (estadoCell) estadoCell.textContent = val > 0 ? 'Disponible' : 'Agotado';
        }
    });

    document.addEventListener('click', e => {
        const btnP = e.target.closest('.btn-guardar-precio');
        if (btnP) {
            const id = parseInt(btnP.dataset.id, 10);
            const input = document.querySelector(`.input-nuevo-precio[data-id="${id}"]`);
            if (!input) return;
            const nuevo = parseInt(input.value || 0, 10);
            const prod = PRODUCTOS.find(p => p.id === id);
            if (prod) {
                prod.precio = nuevo;
                guardarProductosEnStorage();
                renderTablaProductos();
                renderTablaPrecios();
                mostrarProductos();
                alert('Precio actualizado.');
            }
            return;
        }

        const btnS = e.target.closest('.btn-guardar-stock');
        if (btnS) {
            const id = parseInt(btnS.dataset.id, 10);
            const input = document.querySelector(`.input-nuevo-stock[data-id="${id}"]`);
            if (!input) return;
            const nuevo = parseInt(input.value || 0, 10);
            const prod = PRODUCTOS.find(p => p.id === id);
            if (prod) {
                prod.stock = nuevo;
                guardarProductosEnStorage();
                renderTablaProductos();
                renderTablaInventario();
                mostrarProductos();
                alert('Stock actualizado.');
            }
            return;
        }
    });
};