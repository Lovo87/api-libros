// Importar Express
const express = require('express');
const app = express();
const PORT = 3000;

// Middleware para leer JSON
app.use(express.json());

// Datos en memoria (ejemplo de libros)
let libros = [
  { id: 1, nombre: "Cien años de soledad", anio: 1967 },
  { id: 2, nombre: "Don Quijote de la Mancha", anio: 1605 },
  { id: 3, nombre: "El Principito", anio: 1943 }
];

// Ruta raíz
app.get('/', (req, res) => {
  res.json({ mensaje: "Bienvenido a la API de Libros" });
});

// Listar todos los libros
app.get('/libros', (req, res) => {
  res.json(libros);
});

// Buscar libros por nombre (query param)
app.get('/libros/buscar', (req, res) => {
  const nombre = req.query.nombre;
  if (!nombre) {
    return res.status(400).json({ error: "Debe proporcionar un nombre en la query" });
  }
  const resultado = libros.filter(libro =>
    libro.nombre.toLowerCase().includes(nombre.toLowerCase())
  );
  if (resultado.length === 0) {
    return res.status(404).json({ error: "No se encontraron libros con ese nombre" });
  }
  res.json(resultado);
});

// Obtener libro por ID
app.get('/libros/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const libro = libros.find(l => l.id === id);
  if (!libro) {
    return res.status(404).json({ error: "Libro no encontrado" });
  }
  res.json(libro);
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});