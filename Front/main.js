const url = 'http://localhost:3000/';
const container = document.querySelector('tbody');
let results = '';

//modal desde bootstrap
const myModalBook = new bootstrap.Modal(document.getElementById('modalCreateBook'));

const formBook = document.querySelector('form');
const title = document.getElementById('recipient-title');
const author = document.getElementById('recipient-author');
const publisher = document.getElementById('recipient-publisher');
const intro = document.getElementById('message-intro');
const chapters = document.getElementById('recipient-chapter');
const idUser = document.getElementById('recipient-user');
let option = '';


//Para mostrar el modal
btnCreateBook.addEventListener('click', ()=>{
    title.value = '';
    author.value = '';
    publisher.value = '';
    intro.value = '';
    chapters.value = '';
    idUser.value = '';
    myModalBook.show();
    option = 'create';
}
);

//función para mostrar los libros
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
            <td>${book.idUser}</td>
            <td class="text-center">
                <a href="#" class="btn btn-primary btn-edit" data-id="${book.idBook}">Editar</a>
                <a href="#" class="btn btn-danger btn-delete" data-id="${book.idBook}">Eliminar</a>
            </td>
        </tr>
        `;
    });
    container.innerHTML = results; 

}; 
      

//mostrar los libros
fetch(url + 'getBooks')
    .then(res => res.json())
    .then(data => showBooks(data)) 
    .catch(error => console.error('Error al obtener los libros:', error));
