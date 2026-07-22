let books = [
    "Python",
    "Java",
    "C Programming",
    "DBMS",
    "Data Structures"
];

let issuedBooks = [];

displayBooks();

function displayBooks(){

    let bookList=document.getElementById("bookList");
    let issuedList=document.getElementById("issuedList");

    bookList.innerHTML="";
    issuedList.innerHTML="";

    // Available Books
    books.forEach(function(book,index){

        let li=document.createElement("li");

        li.innerHTML=
        book+
        "<button class='issueBtn' onclick='issueBook("+index+")'>Issue</button>";

        bookList.appendChild(li);

    });

    // Issued Books
    issuedBooks.forEach(function(book,index){

        let li=document.createElement("li");

        li.innerHTML=
        book+
        "<button class='returnBtn' onclick='returnBook("+index+")'>Return</button>";

        issuedList.appendChild(li);

    });

}

function addBook(){

    let input=document.getElementById("bookInput");

    let name=input.value.trim();

    if(name==""){
        alert("Enter Book Name");
        return;
    }

    books.push(name);

    input.value="";

    displayBooks();

}

function issueBook(index){

    issuedBooks.push(books[index]);

    books.splice(index,1);

    displayBooks();

}

function returnBook(index){

    books.push(issuedBooks[index]);

    issuedBooks.splice(index,1);

    displayBooks();

}