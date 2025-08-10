class Books {
  private title: string;
  private author: string;
  constructor(title: string, author: string) {
    this.title = title;
    this.author = author;
  }
  getTitle() {
    return this.title;
  }
  getAuthor() {
    return this.author;
  }
}
class Library {
  books: Books[];
  constructor(books: Books[]) {
    this.books = books;
  }
  addBook(book: Books) {
    this.books.push(book);
  }
  showAll(books: Books[]) {
    books.forEach((book) => {
      console.log(book.getTitle());
      console.log(book.getAuthor());
    });
  }
}
const book1 = new Books("Dac Nhan Tam", "Nha Gia Kim");
const books: Books[] = [book1];
const library = new Library(books);
library.addBook(book1);
library.showAll(books);

