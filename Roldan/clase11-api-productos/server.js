const express = require('express');
const app = express();
const PORT = 3000;
// Permite recibir datos en formato JSON
app.use(express.json());
// Publica los archivos de la carpeta public
app.use(express.static('public'));
// "Base de datos" temporal
let productos = [
{ id: 1, nombre: 'Laptop', precio: 850, Categoria: 'Dispositivo' },
{ id: 2, nombre: 'Mouse', precio: 15, Categoria: 'Perifericos' },
{ id: 3, nombre: 'Teclado', precio: 25, Categoria: 'Perifericos' }
];
let siguienteId = 4;
// Aquí se agregarán las rutas (Partes 2 a 4)
//Parte 2
// Listar todos los productos
app.get('/productos', (req, res) => {
res.json(productos);
});
// Obtener un producto por su id
app.get('/productos/:id', (req, res) => {
const id = Number(req.params.id);
const producto = productos.find(p => p.id === id);
if (!producto) {
return res.status(404)
.json({ error: 'Producto no encontrado' });
}
res.json(producto);
});
//Parte 3
// Crear un producto nuevo
app.post('/productos', (req, res) => {
    const { nombre, precio, Categoria } = req.body || {};

    if (!nombre || (precio === undefined) || Categoria === undefined) {
            return res.status(400).json({
            error: 'Nombre, precio y Categoria son obligatorios'
        });
        }
        if (isNaN(Number(precio)) || Number(precio) < 0) {
    return res.status(400).json({
        error: 'El precio debe ser un numero positivo o cero'
    });
}

    const nuevo = {
        id: siguienteId++,
        nombre,
        precio: Number(precio),
        Categoria
    };

    productos.push(nuevo);
    res.status(201).json(nuevo);
});
//Parte4
// Actualizar un producto
app.put('/productos/:id', (req, res) => {
    const id = Number(req.params.id);
    const producto = productos.find(p => p.id === id);

    if (!producto) {
        return res.status(404)
            .json({ error: 'Producto no encontrado' });
    }

    const { nombre, precio, Categoria } = req.body || {};
 if (precio !== undefined) {
        if (isNaN(Number(precio)) || Number(precio) < 0) {
            return res.status(400).json({
                error: 'El precio debe ser un numero positivo o cero'
            });
        }
    }
    if (nombre !== undefined) producto.nombre = nombre;
    if (precio !== undefined) producto.precio = Number(precio);
    if (Categoria !== undefined) producto.Categoria = Categoria;

    res.json(producto);
});
// Eliminar un producto
app.delete('/productos/:id', (req, res) => {
const id = Number(req.params.id);
const existe = productos.some(p => p.id === id);
if (!existe) {
return res.status(404)
.json({ error: 'Producto no encontrado' });
}
productos = productos.filter(p => p.id !== id);
res.json({ mensaje: 'Producto eliminado' });
});

// Buscar productos por nombre
app.get('/buscar', (req, res) => {
    const nombre = req.query.nombre;

    if (!nombre) {
        return res.status(400).json({
            error: 'Debe ingresar un nombre'
        });
    }

    const resultado = productos.filter(p =>
        p.nombre.toLowerCase().includes(nombre.toLowerCase())
    );

    res.json(resultado);
});

app.listen(PORT, () => {
console.log(`Servidor en http://localhost:${PORT}`);
});
