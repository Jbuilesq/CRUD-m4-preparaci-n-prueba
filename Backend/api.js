//todo lo basico para la conexion 
// Importa la conexión a la base de datos (export por defecto desde ./db.js)
import db from './db.js';
// Importa el framework Express para crear el servidor HTTP
import express from 'express';
// Importa CORS para permitir peticiones desde otros orígenes (frontends, Postman, etc.)
import cors from 'cors';

const port = 3000 // Puerto donde el servidor escuchará las peticiones
const app = express(); // Crea la aplicación Express
app.use(cors()); // Habilita CORS en todas las rutas
app.use(express.json()); // Middleware que parsea JSON y llena req.body

//Aqui van toda la logica del crud-------------------------------------------------------------------

// POST Create crear registro (C de CRUD)
app.post('/books', (req, res) => {
    console.log(req.body);
    
    // Desestructuramos los campos esperados del cuerpo de la petición (los campos deben ser los mismos que en la base de datos)
    const { title, author, publisher, intro, chapters, idUser } = req.body;

    // Consulta SQL para insertar un nuevo registro en la tabla employees usando placeholders
    const sql = `
        INSERT INTO books (title, author, publisher, intro, chapters, idUser)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    // Ejecuta la consulta pasando los valores en el orden de los placeholders
    db.query(sql, [title, author, publisher, intro, chapters, idUser], (err, result) => {
        // Si ocurre un error en la BD, lo registramos y devolvemos 500
        if (err) {
            console.error('Error al insertar libro:', err);
            return res.status(500).json({ error: 'Error al insertar libro' });
        }
        // Si todo va bien, devolvemos 201 Created y el id generado
        res.status(201).json({ message: 'libro insertado correctamente', id: result.insertId });
    });
});


// GET lee todos los registros que hay (R de CRUD)
app.get('/books', (req, res) => {
    // Consulta SQL para obtener todos los empleados
    const sql = 'SELECT * FROM vista_libro_usuario ORDER BY idBook ASC';
    // CREATE VIEW nombreDeLaVista AS
    // SELECT b.idBook, b.title, b.author, b.publisher, b.intro, b.chapters, u.name FROM books b JOIN users u ON b.idUser = u.idUser;



    // Ejecuta la consulta sin parámetros
    db.query(sql, (err, results) => {
        // Si hay error en la BD, lo registramos y devolvemos 500
        if (err) {
            console.error('Error al obtener los libros:', err);
            return res.status(500).json({ error: 'Error al obtener los libros' });
        }
        // Devolvemos los resultados en formato JSON
        res.json(results);
    });
});


// //   Obtener un solo dato por id

app.get('/books/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'SELECT * FROM books WHERE idBook = ?';

    db.query(sql, [id], (err, results) => {
        if (err) {
            console.error('Error al obtener el libro:', err);
            return res.status(500).json({ error: 'Error al obtener el libro' });
        }
        
        if (results.length === 0) {
            return res.status(404).json({ message: 'Libro no encontrado' });
        }

        res.json(results[0]); // Devuelve solo un objeto
    });
});


// ACTUALIZAR un empleado (U de CRUD)
app.put('/books/:idBook', (req, res) => {
    // Captura el id pasado en la URL (/empleados/:idEmployee)
    const { idBook } = req.params;
    // Desestructuramos los campos que vienen en el body para actualizar
    const {title, author, publisher, intro, chapters, idUser } = req.body;

    // Consulta SQL para actualizar el registro identificado por idBook
    const sql = `
        UPDATE books   
        SET title = ?, author = ?, publisher = ?, intro = ?, chapters = ?, idUser = ?
        WHERE idBook = ?
    `;

    // Ejecuta la consulta pasando los nuevos valores y el id al final
    db.query(sql, [title, author, publisher, intro, chapters, idUser, idBook], (err, result) => {
        // Si hay error en la BD, lo registramos y devolvemos 500
        if (err) {
            console.error('Error al actualizar libro:', err);
            return res.status(500).json({ error: 'Error al actualizar libro' });
        }
        // Si no se afectaron filas significa que no se encontró el empleado -> 404
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'libro no encontrado' });
        }
        // Respuesta exitosa
        res.json({ message: 'Libro actualizado correctamente' });
    });
});

// ELIMINAR un empleado (D de CRUD)
app.delete('/books/:idBook', (req, res) => {
    // Captura el id pasado en la URL (/name endpoint/:id)
    const { idBook } = req.params;

    // Consulta SQL para eliminar el registro con el id dado
    const sql = `DELETE FROM books WHERE idBook = ?`;

    // Ejecuta la consulta pasando el id como parámetro
    db.query(sql, [idBook], (err, result) => {
        // Si hay error en la BD, lo registramos y devolvemos 500
        if (err) {
            console.error('Error al eliminar Libro:', err);
            return res.status(500).json({ error: 'Error al eliminar Libro' });
        }
        // Si no se afectaron filas significa que no se encontró el empleado -> 404
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Libro no encontrado' });
        }
        // Respuesta exitosa
        res.json({ message: 'Libro eliminado correctamente' });
    });
});


//aqui finaliza la logica del crud---------------------------------------------------------

// necesario para arrancar el servidor y escuchar en el puerto definido
app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});
