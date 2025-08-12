// import fs from 'fs';
// import path from 'path';
// import csv from 'csv-parser';
// import connection from './db.js';

// export const uploadCSVBack = () => {
//     const result = [];
//     const filePath = path.join(process.cwd(), 'libros.csv');

//     fs.createReadStream(filePath)
//         .pipe(csv())
//         .on('data', (row) => {
//             result.push(row);
//         })
//         .on('end', () => {
//             result.forEach((book) => {
//                 const query = `INSERT INTO books(title, author, publisher, intro, chapters, idUser)
//                                VALUES(?,?,?,?,?,?)`;

//                 const values = [
//                     book.title,
//                     book.author,
//                     book.publisher,
//                     book.intro,
//                     book.chapters,
//                     book.idUser
//                 ];

//                 connection.query(query, values, (err, result) => {
//                     if (err) {
//                         console.error("Error al insertar", err);
//                     } else {
//                         console.log(`Libro insertado ID: ${result.insertId}`);
//                     }
//                 });
//             });
//         });
// };


import fs from 'fs';
import path from 'path';
import csv from 'csv-parser';
import connection from './db.js';

// Función genérica para cargar un CSV en la tabla que quieras
const uploadCSV = (fileName, insertQuery, mapRowToValues) => {
    const filePath = path.join(process.cwd(), fileName);
    const result = [];

    fs.createReadStream(filePath)
        .pipe(csv())
        .on('data', (row) => {
            result.push(row);
        })
        .on('end', () => {
            result.forEach((item) => {
                const values = mapRowToValues(item);
                connection.query(insertQuery, values, (err, res) => {
                    if (err) {
                        console.error(`Error al insertar desde ${fileName}:`, err);
                    } else {
                        console.log(`Registro insertado desde ${fileName}, ID: ${res.insertId}`);
                    }
                });
            });
        });
};

// Cargar libros
export const uploadBooks = () => {
    const query = `INSERT INTO books(title, author, publisher, intro, chapters, idUser) VALUES(?,?,?,?,?,?)`;
    uploadCSV('libros.csv', query, (book) => [
        book.title,
        book.author,
        book.publisher,
        book.intro,
        book.chapters,
        book.idUser
    ]);
};

// Cargar usuarios
export const uploadUsers = () => {
    const query = `INSERT INTO users(name, lastname, lastname2, email, city, age) VALUES(?,?,?,?,?,?)`;
    uploadCSV('usuarios.csv', query, (user) => [
        user.name,
        user.lastname,
        user.lastname2,
        user.email,
        user.city,
        user.age
    ]);
};