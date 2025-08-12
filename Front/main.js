// URL base del endpoint para libros
const url = 'http://localhost:3000/books/';

// Contenedor donde se mostrarán los libros (dentro de la tabla)
const container = document.querySelector('tbody');

// Variable para ir acumulando el HTML con los resultados
let results = '';

// Inicializa el modal de Bootstrap para crear/editar libros
const myModalBook = new bootstrap.Modal(document.getElementById('modalCreateBook'));

// Elementos del formulario para libros
const formBook = document.querySelector('form');
const title = document.getElementById('recipient-title');
const author = document.getElementById('recipient-author');
const publisher = document.getElementById('recipient-publisher');
const intro = document.getElementById('message-intro');
const chapters = document.getElementById('recipient-chapter');
const idUser = document.getElementById('recipient-user');

// Variable para saber si estamos creando o editando
let option = '';


// -------------------- MOSTRAR MODAL PARA CREAR LIBRO --------------------
btnCreateBook.addEventListener('click', () => {
    // Limpia los campos del formulario
    title.value = '';
    author.value = '';
    publisher.value = '';
    intro.value = '';
    chapters.value = '';
    idUser.value = '';

    // Carga los usuarios para el campo "prestado a"
    loadUsers();

    // Muestra el modal
    myModalBook.show();

    // Marca la opción como "crear"
    option = 'create';
});


// -------------------- FUNCIÓN PARA MOSTRAR LOS LIBROS --------------------
const showBooks = (dat) => {
    dat.forEach(book => {
        results += `
        <tr>
            <td>${book.idBook}</td>
            <td>${book.title}</td>
            <td>${book.author}</td>
            <td>${book.publisher}</td> 
            <td>${book.intro}</td>
            <td>${book.chapters}</td>
            <td>${book.name}</td>
            <td class="text-center">
                <a href="#" class="btnEdit btn-primary btn" data-id="${book.idBook}">Editar</a>
                <a href="#" class="btnDelete btn-danger btn" data-id="${book.idBook}">Eliminar</a>
            </td>
        </tr>
        `;
    });
    container.innerHTML = results; 
}; 


// -------------------- CARGAR LIBROS DESDE EL BACKEND --------------------
fetch(url)
    .then(res => res.json())
    .then(data => showBooks(data)) 
    .catch(error => console.error('Error al obtener los libros:', error));


// -------------------- FUNCIÓN DELEGADA PARA EVENTOS --------------------
// Permite escuchar eventos en elementos creados dinámicamente
const on = (element, evento, selector, handle) => {
    element.addEventListener(evento, (e) => {
        const el = e.target.closest(selector);
        if (el && element.contains(el)) {
            handle(e);
        }
    });
};


// -------------------- ELIMINAR LIBRO --------------------
on(document, 'click', '.btnDelete', (e) => {
    const row = e.target.parentNode.parentNode; // Fila de la tabla
    const id = row.firstElementChild.innerHTML; // ID del libro
    const name = row.children[1].innerHTML;     // Título del libro

    alertify.confirm(
        `¿Estás seguro que deseas eliminar el libro ${name}?`,
        function () {
            fetch(url + id, { method: 'DELETE' })
                .then(res => res.json())
                .then(() => location.reload());
        },
        function () {
            alertify.error('Cancelado');
        }
    );
});


// -------------------- EDITAR LIBRO --------------------
let idForm = 0;
on(document, 'click', '.btnEdit', (e) => {
    const row = e.target.parentNode.parentNode;

    // Guardar el ID del libro
    idForm = row.children[0].innerHTML;

    // Cargar los valores en el formulario
    title.value = row.children[1].innerHTML;
    author.value = row.children[2].innerHTML;
    publisher.value = row.children[3].innerHTML;
    intro.value = row.children[4].innerHTML;
    chapters.value = row.children[5].innerHTML;
    idUser.value = row.children[6].innerHTML;

    // Cambiar a modo "editar"
    option = 'edit';

    // Mostrar modal
    myModalBook.show();
});


// -------------------- CREAR O EDITAR LIBRO --------------------
formBook.addEventListener('submit', (e) => {
    e.preventDefault();

    // Datos del libro a enviar
    const bookData = {
        title: title.value,
        author: author.value,
        publisher: publisher.value,
        intro: intro.value,
        chapters: chapters.value,
        idUser: document.getElementById('recipient-user-id').value 
    };

    // Crear nuevo libro
    if (option === 'create') {
        fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(bookData)
        })
        .then(res => res.json())
        .then(() => location.reload())
        .catch(error => console.error('Error al crear el libro:', error));

    // Editar libro existente
    } else if (option === 'edit') {
        fetch(url + idForm, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(bookData)
        })
        .then(res => res.json())
        .then(() => location.reload())
        .catch(error => console.error('Error al editar el libro:', error));
    }
});


// -------------------- CARGAR LIBROS DESDE CSV --------------------
const btnLoadBooksCSV = document.getElementById('btnLoadBooksCSV');
btnLoadBooksCSV.addEventListener('click', () => {
    fetch(url + 'upload-books', { method: 'POST' })
        .then(res => res.json())
        .then(() => location.reload())
        .catch(error => console.error('Error al cargar el CSV:', error));
});


// -------------------- CARGAR USUARIOS DESDE CSV --------------------
const btnLoadUsersCSV = document.getElementById('btnLoadUsersCSV');
btnLoadUsersCSV.addEventListener('click', () => {
    fetch(url + 'upload-users', { method: 'POST' })
        .then(res => res.json())
        .then(() => location.reload())
        .catch(error => console.error('Error al cargar el CSV:', error));
});


// -------------------- CARGAR USUARIOS PARA LISTA --------------------
function loadUsers() {
    fetch('http://localhost:3000/users')
        .then(res => res.json())
        .then(data => {
            const datalist = document.getElementById('usersList');
            datalist.innerHTML = '';

            // Crear opciones para cada usuario
            data.forEach(usuario => {
                const option = document.createElement('option');
                option.value = usuario.name;
                option.dataset.id = usuario.idUser;
                datalist.appendChild(option);
            });

            // Guardar ID del usuario cuando se selecciona uno
            const input = document.getElementById('recipient-user');
            input.addEventListener('input', function () {
                const selectedOption = Array.from(datalist.options)
                    .find(opt => opt.value === this.value);

                if (selectedOption) {
                    document.getElementById('recipient-user-id').value = selectedOption.dataset.id;
                } else {
                    document.getElementById('recipient-user-id').value = '';
                }
            });
        })
        .catch(error => console.error('Error al cargar usuarios:', error));
}
