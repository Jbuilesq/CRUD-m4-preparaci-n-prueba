const url = 'http://localhost:3000/books/';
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
      

//mostrar los libros
fetch(url)
    .then(res => res.json())
    .then(data => showBooks(data)) 
    .catch(error => console.error('Error al obtener los libros:', error));





const on = (element, evento, selector, handle) => {
    console.log(element);
    console.log(evento);
    console.log(selector);
    console.log(handle);

    element.addEventListener(evento, (e) => {
        const el = e.target.closest(selector);
        if (el && element.contains(el)) {
            handle(e);
        }
    });
};

on(document, 'click', '.btnDelete', (e) => {
    const row = e.target.parentNode.parentNode;
    const id = row.firstElementChild.innerHTML;
    const name = row.children[1].innerHTML;
    alertify.confirm(`Estas seguro que deseas eliminar el libro ${name}`,
        function () {
            fetch(url+id,{
                method: 'DELETE'
            })
            .then ( res=>res.json())
            .then (()=> location.reload())
        },
        function () {
            alertify.error('Cancel');
        });
});



let idForm = 0;

on(document, 'click', '.btnEdit', (e) => {
    console.log('Edit button clicked');
    const row = e.target.parentNode.parentNode;

    idForm = row.children[0].innerHTML;

    const titleText = row.children[1].innerHTML;
    const authorText = row.children[2].innerHTML;
    const publisherText = row.children[3].innerHTML;
    const introText = row.children[4].innerHTML;
    const chaptersText = row.children[5].innerHTML;
    const nameText = row.children[6].innerHTML;

    title.value = titleText;
    author.value = authorText;
    publisher.value = publisherText;
    intro.value = introText;
    chapters.value = chaptersText;
    idUser.value = nameText;

    option = 'edit';
    myModalBook.show();
});

formBook.addEventListener('submit', (e) => {
    e.preventDefault();

    const bookData = {
        title: title.value,
        author: author.value,
        publisher: publisher.value,
        intro: intro.value,
        chapters: chapters.value,
        idUser: idUser.value
    };

    if (option === 'create') {
        fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(bookData)
        })
        .then(res => res.json())
        .then(() => location.reload())
        .catch(error => console.error('Error al crear el libro:', error));
    } else if (option === 'edit') {
        fetch(url + idForm, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(bookData)
        })
        .then(res => res.json())
        .then(() => location.reload())
        .catch(error => console.error('Error al editar el libro:', error));
    }
});
