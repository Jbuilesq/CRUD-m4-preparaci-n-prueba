 Proyecto de Gestión de Libros y Usuarios
Este proyecto es una API REST construida con Node.js y Express que permite:

Cargar datos de libros y usuarios desde archivos CSV a una base de datos MySQL.

Realizar operaciones CRUD (Crear, Leer, Actualizar y Eliminar) sobre libros.

Obtener la lista de usuarios para asociar un libro prestado.

🚀 Requisitos previos
Antes de empezar, asegúrate de tener instalado en tu sistema:

Node.js (v16 o superior recomendado)

MySQL

npm (incluido con Node.js)

📦 Instalación
Clonar el repositorio

bash
Copiar
Editar
git clone https://github.com/tu-usuario/tu-repositorio.git
cd tu-repositorio
Instalar dependencias

bash
Copiar
Editar
npm install
Configurar la base de datos

Crea una base de datos en MySQL.

Configura el archivo db.js con tus credenciales:

js
Copiar
Editar
import mysql from 'mysql2';

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'tu_password',
    database: 'tu_base_de_datos'
});

export default connection;
Configurar package.json
Asegúrate de tener:

json
Copiar
Editar
"type": "module"
▶️ Ejecución del proyecto
Iniciar el servidor

bash
Copiar
Editar
node api.js
Acceder a la API
El servidor estará disponible en:

arduino
Copiar
Editar
http://localhost:3000
📂 Endpoints principales
📥 Cargar datos desde CSV
POST /books/upload-books → Carga libros desde un archivo CSV.

POST /books/upload-users → Carga usuarios desde un archivo CSV.

📚 CRUD de Libros
POST /books → Crear un libro.

GET /books → Listar todos los libros.

GET /books/:id → Obtener un libro por su ID.

PUT /books/:idBook → Actualizar un libro.

DELETE /books/:idBook → Eliminar un libro.

👥 Usuarios
GET /users → Obtener lista de usuarios (id y nombre).

🛠 Cómo funciona la carga de CSV
La API incluye funciones (uploadBooks y uploadUsers en helpers.js) que:

Leen un archivo CSV.

Procesan cada fila.

Insertan los datos en la base de datos.

Ejemplo de uso desde el frontend:

js
Copiar
Editar
fetch('http://localhost:3000/books/upload-books', {
    method: 'POST'
})
.then(res => res.json())
.then(data => console.log(data))
.catch(err => console.error(err));
🖥 Ejemplo de integración Frontend
Para el input "Prestado a" (idUser), se usa un <datalist> que carga los usuarios:

html
Copiar
Editar
<input list="usersList" id="idUserInput">
<datalist id="usersList"></datalist>
<input type="hidden" id="idUser" name="idUser">
Y en JavaScript:

js
Copiar
Editar
function loadUsers() {
    fetch('http://localhost:3000/users')
        .then(res => res.json())
        .then(data => {
            const datalist = document.getElementById('usersList');
            datalist.innerHTML = '';
            data.forEach(u => {
                const option = document.createElement('option');
                option.value = u.name;
                option.dataset.id = u.idUser;
                datalist.appendChild(option);
            });
        });
}
📌 Notas
Asegúrate de que tu base de datos tenga las tablas y la vista nombreDeLaVista creada para el endpoint /books.

La carga desde CSV asume que los archivos están en rutas definidas dentro de helpers.js.

El frontend debe llamar a los endpoints usando la URL del servidor (http://localhost:3000/...).