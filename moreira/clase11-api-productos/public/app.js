const lista = document.getElementById('lista');
const formulario = document.getElementById('formulario');

// Mostrar productos
function mostrarProductos(productos) {
    lista.innerHTML = '';

    if (productos.length === 0) {
        lista.textContent = 'No se encontraron productos';
        return;
    }

    productos.forEach(p => {
        const li = document.createElement('li');

        li.textContent = `${p.id} - ${p.nombre}: $${p.precio}`
            + (p.Categoria ? ` (${p.Categoria}) ` : ' ');

        // Boton eliminar
        const boton = document.createElement('button');
        boton.textContent = 'Eliminar';

        boton.addEventListener('click', async () => {
            await fetch(`/productos/${p.id}`, {
                method: 'DELETE'
            });

            cargarProductos();
        });

        li.appendChild(boton);
        lista.appendChild(li);
    });
}

// GET: listar todos los productos
async function cargarProductos() {
    const respuesta = await fetch('/productos');
    const productos = await respuesta.json();

    mostrarProductos(productos);
}

// GET: buscar productos por nombre
async function buscarProductos() {
    const nombre = document.getElementById('buscador').value;

    if (nombre.trim() === '') {
        cargarProductos();
        return;
    }

    const respuesta = await fetch(
        `/buscar?nombre=${encodeURIComponent(nombre)}`
    );

    const productos = await respuesta.json();

    mostrarProductos(productos);
}

// POST: agregar productos
formulario.addEventListener('submit', async (e) => {
    e.preventDefault();

    const respuesta = await fetch('/productos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            nombre: document.getElementById('nombre').value,
            precio: document.getElementById('precio').value,
            Categoria: document.getElementById('Categoria').value
        })
    });

    const datos = await respuesta.json();

    if (!respuesta.ok) {
        alert(datos.error);
        return;
    }

    formulario.reset();
    cargarProductos();
});

cargarProductos();