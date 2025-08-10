class Book3 {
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
class Library3 {
  books: Book3[];
  constructor(books: Book3[]) {
    this.books = books;
  }
  addBook(book: Book3) {
    this.books.push(book);
  }
  showAll(books: Book3[]) {
    books.forEach((book) => {
      console.log(book.getId());
      console.log(book.getTitle());
      console.log(book.getAuthor());
    });
  }
  fixbook(books: Book3[], id: number) {
    books.forEach((value, index) => {
      if (value.getId() === id) {
        books[index] = new Book3(1, "Nha Gia Kim", "abc");
      }
    });
  }
  findBook(books: Book3[], name: string) {
    return books.filter(value => value.getTitle() === name);
  }
  deleteBook(books: Book3[], id: number){
    return books.filter(value => value.getId() !== id);
  }
}
const newBook2 = new Book3(0, "Dac Nhan Tam", "Nha Gia Kim");
const allBooks2: Book3[] = [];
const tempLibrary2 = new Library3(allBooks2);
tempLibrary2.addBook(newBook2);
tempLibrary2.showAll(allBooks2);
const filtered2: Book3[] = tempLibrary2.deleteBook(allBooks2, 0);
tempLibrary2.showAll(filtered2);
