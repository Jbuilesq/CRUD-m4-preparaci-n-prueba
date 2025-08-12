//todo lo basico para la conexion 
// Importa la conexión a la base de datos (export por defecto desde ./db.js)
import db from './db.js';
// Importa el framework Express para crear el servidor HTTP
import express from 'express';
// Importa CORS para permitir peticiones desde otros orígenes (frontends, Postman, etc.)
import cors from 'cors';
// importante el type module en el package.json para poder usar import y export

// Importa funciones auxiliares desde helpers.js para subir datos de libros y usuarios desde archivos CSV
import { uploadBooks, uploadUsers } from './helpers.js';


// Define el puerto donde el servidor escuchará las peticiones
const port = 3000 
// Crea una instancia de la aplicación Express
const app = express(); 
// Habilita CORS en todas las rutas para que otros orígenes puedan hacer peticiones
app.use(cors()); 
// Middleware de Express que interpreta el cuerpo de las peticiones como JSON y lo almacena en req.body
app.use(express.json()); 


//endponit uploadData aqui se procesa el archivo csv y se sube a la base de datos
// app.post('/books/uploadCSV', (req,res) =>{
//     console.log("Subiendo CSV a la base de datos");
//     uploadCSVBack();
//     console.log("Funciono");
//     res.json({result:"bd actualizada"});
// });

// Endpoint POST para cargar libros desde un archivo CSV a la base de datos
app.post('/books/upload-books', (req, res) => {
    uploadBooks(); // Llama la función que hace la carga de libros
    console.log("Libros cargados correctamente en la BD");
    res.json({ result: 'Libros cargados a la base de datos' });
});

// Endpoint POST para cargar usuarios desde un archivo CSV a la base de datos
app.post('/books/upload-users', (req, res) => {
    uploadUsers(); // Llama la función que hace la carga de usuarios
    console.log("Usuarios cargados correctamente en la BD");
    res.json({ result: 'Usuarios cargados a la base de datos' });
});


//Aqui van toda la logica del crud-------------------------------------------------------------------

// POST Create crear registro (C de CRUD)
app.post('/books', (req, res) => {
    console.log(req.body); // Muestra en consola el cuerpo de la petición
    
    // Extrae los campos esperados del cuerpo de la petición (debe coincidir con la estructura de la BD)
    const { title, author, publisher, intro, chapters, idUser } = req.body;

    // Consulta SQL para insertar un nuevo libro en la tabla books con placeholders (?)
    const sql = `
        INSERT INTO books (title, author, publisher, intro, chapters, idUser)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    // Ejecuta la consulta pasando los valores en el mismo orden que los placeholders
    db.query(sql, [title, author, publisher, intro, chapters, idUser], (err, result) => {
        // Si ocurre un error, lo muestra y devuelve un código 500
        if (err) {
            console.error('Error al insertar libro:', err);
            return res.status(500).json({ error: 'Error al insertar libro' });
        }
        // Si se inserta correctamente, responde con estado 201 y el id generado
        res.status(201).json({ message: 'libro insertado correctamente', id: result.insertId });
    });
});


// GET lee todos los registros que hay (R de CRUD)
app.get('/books', (req, res) => {
    // Consulta SQL para obtener todos los libros (utiliza una vista que une libros y usuarios)
    const sql = 'SELECT * FROM nombreDeLaVista ORDER BY idBook ASC';
    // CREATE VIEW nombreDeLaVista AS
    // SELECT b.idBook, b.title, b.author, b.publisher, b.intro, b.chapters, u.name FROM books b JOIN users u ON b.idUser = u.idUser;

    // Ejecuta la consulta
    db.query(sql, (err, results) => {
        // Si hay error, lo muestra y responde con 500
        if (err) {
            console.error('Error al obtener los libros:', err);
            return res.status(500).json({ error: 'Error al obtener los libros' });
        }
        // Devuelve los resultados como JSON
        res.json(results);
    });
});


//   Obtener un solo dato por id
app.get('/books/:id', (req, res) => {
    const { id } = req.params; // Captura el id de la URL
    const sql = 'SELECT * FROM books WHERE idBook = ?'; // Consulta filtrando por id

    db.query(sql, [id], (err, results) => {
        if (err) {
            console.error('Error al obtener el libro:', err);
            return res.status(500).json({ error: 'Error al obtener el libro' });
        }
        
        if (results.length === 0) { // Si no hay resultados
            return res.status(404).json({ message: 'Libro no encontrado' });
        }

        res.json(results[0]); // Devuelve solo un libro
    });
});


// ACTUALIZAR un libro (U de CRUD)
app.put('/books/:idBook', (req, res) => {
    const { idBook } = req.params; // Captura id del libro a actualizar
    const {title, author, publisher, intro, chapters, idUser } = req.body; // Datos a actualizar

    // Consulta SQL para actualizar el libro por id
    const sql = `
        UPDATE books   
        SET title = ?, author = ?, publisher = ?, intro = ?, chapters = ?, idUser = ?
        WHERE idBook = ?
    `;

    db.query(sql, [title, author, publisher, intro, chapters, idUser, idBook], (err, result) => {
        if (err) {
            console.error('Error al actualizar libro:', err);
            return res.status(500).json({ error: 'Error al actualizar libro' });
        }
        if (result.affectedRows === 0) { // Si no encontró el libro
            return res.status(404).json({ message: 'libro no encontrado' });
        }
        res.json({ message: 'Libro actualizado correctamente' });
    });
});

// ELIMINAR un libro (D de CRUD)
app.delete('/books/:idBook', (req, res) => {
    const { idBook } = req.params; // id del libro a eliminar

    const sql = `DELETE FROM books WHERE idBook = ?`;

    db.query(sql, [idBook], (err, result) => {
        if (err) {
            console.error('Error al eliminar Libro:', err);
            return res.status(500).json({ error: 'Error al eliminar Libro' });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Libro no encontrado' });
        }
        res.json({ message: 'Libro eliminado correctamente' });
    });
});


//aqui finaliza la logica del crud---------------------------------------------------------

// Endpoint para obtener la lista de usuarios (usado en el input "prestado a" del front)
app.get('/users', (req, res) => {
    const sql = 'SELECT idUser, name FROM users'; // Solo selecciona id y nombre
    db.query(sql, (err, results) => {
        if (err) {
            console.error('Error al obtener usuarios:', err);
            return res.status(500).json({ error: 'Error al obtener usuarios' });
        }
        res.json(results); // Devuelve la lista en formato JSON
    });
});


// Inicia el servidor y lo pone a escuchar en el puerto definido
app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});
