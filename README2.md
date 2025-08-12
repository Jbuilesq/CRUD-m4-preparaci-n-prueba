# Proyecto Gestión de Libros y Usuarios con CSV

Este proyecto permite:
- Cargar libros y usuarios desde archivos CSV al backend.
- Listar usuarios registrados en un campo de autocompletado en el frontend.
- Asociar un libro a un usuario mediante su ID (llave foránea).

## Tecnologías utilizadas
- **Node.js** + **Express** para el backend.
- **MySQL** para la base de datos.
- **HTML/CSS/JavaScript** para el frontend.

## Estructura del Proyecto
```
/backend
    app.js                # Servidor Express
    helpers/              # Funciones para cargar CSV
    db.js                 # Conexión a la base de datos
/frontend
    index.html            # Interfaz
    main.js               # Lógica del frontend
```

## Funcionalidades principales

### 1. Cargar CSV desde el Backend
El backend contiene un helper que lee y procesa archivos CSV (por ejemplo, `library.csv` y `users.csv`) y los inserta en la base de datos.

Ejemplo de endpoint:
```js
app.post('/books/upload-books', (req, res) => {
    uploadBooks();
    res.send('Libros cargados a la base de datos');
});
```

### 2. Obtener lista de usuarios
Endpoint:
```js
app.get('/users', (req, res) => {
    const sql = 'SELECT idUser, name FROM users';
    connection.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: 'Error al obtener usuarios' });
        res.json(results);
    });
});
```

### 3. Mostrar usuarios en un campo de autocompletado
En el frontend, se utiliza `<datalist>` para listar usuarios por nombre y asociar su `idUser` en un campo oculto.

```html
<input list="usersList" id="idUserInput" placeholder="Buscar usuario...">
<datalist id="usersList"></datalist>
<input type="hidden" id="idUser" name="idUser">
```

Código JS para cargar usuarios:
```js
function loadUsers() {
    fetch('http://localhost:3000/users')
        .then(res => res.json())
        .then(data => {
            const datalist = document.getElementById('usersList');
            datalist.innerHTML = '';
            data.forEach(usuario => {
                const option = document.createElement('option');
                option.value = usuario.name;
                option.dataset.id = usuario.idUser;
                datalist.appendChild(option);
            });
            const input = document.getElementById('idUserInput');
            input.addEventListener('input', function () {
                const selectedOption = Array.from(datalist.options)
                    .find(opt => opt.value === this.value);
                document.getElementById('idUser').value = selectedOption ? selectedOption.dataset.id : '';
            });
        })
        .catch(error => console.error('Error al cargar usuarios:', error));
}
```

## Cómo usar
1. Colocar los archivos CSV (`library.csv` y `users.csv`) en la carpeta correcta.
2. Ejecutar el backend:
```bash
npm install
node app.js
```
3. Abrir el `index.html` en el navegador.
4. Presionar el botón para cargar CSV o registrar un nuevo libro.

## Requisitos
- Node.js >= 14
- MySQL >= 5.7

## Autor
Proyecto desarrollado por [Tu Nombre].
