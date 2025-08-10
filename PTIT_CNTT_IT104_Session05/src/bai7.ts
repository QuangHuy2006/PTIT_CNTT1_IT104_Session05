class Book {
  private id: number;
  private title: string;
  private author: string;
  constructor(id: number, title: string, author: string) {
    this.id = id;
    this.title = title;
    this.author = author;
  }
  getTitle() {
    return this.title;
  }
  getAuthor() {
    return this.author;
  }
  getId() {
    return this.id;
  }
}
class Librarys {
  books: Book[];
  constructor(books: Book[]) {
    this.books = books;
  }
  addBook(book: Book) {
    this.books.push(book);
  }
  showAll(books: Book[]) {
    books.forEach((book) => {
      console.log(book.getId());
      console.log(book.getTitle());
      console.log(book.getAuthor());
    });
  }
  fixbook(books: Book[], id:number) {
    books.forEach((value,index) => {
        if(value.getId() === id){
           books[index] = new Book(1, "Nha Gia Kim", "abc");
        }
    });
  }
}
const book2 = new Book(0, "Dac Nhan Tam", "Nha Gia Kim");
const book3: Book[] = [];
const librarys = new Librarys(book3);
librarys.addBook(book2);
librarys.showAll(book3);
librarys.fixbook(book3, 0);
librarys.showAll(book3);
