class Book2 {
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
class Library2 {
  books: Book2[];
  constructor(books: Book2[]) {
    this.books = books;
  }
  addBook(book: Book2) {
    this.books.push(book);
  }
  showAll(books: Book2[]) {
    books.forEach((book) => {
      console.log(book.getId());
      console.log(book.getTitle());
      console.log(book.getAuthor());
    });
  }
  fixbook(books: Book2[], id: number) {
    books.forEach((value, index) => {
      if (value.getId() === id) {
        books[index] = new Book2(1, "Nha Gia Kim", "abc");
      }
    });
  }
  findBook(books: Book2[], name: string) {
    return books.filter(value => value.getTitle() === name);
  }
}
const newBook = new Book2(0, "Dac Nhan Tam", "Nha Gia Kim");
const allBooks: Book2[] = [];
const tempLibrary = new Library2(allBooks);
tempLibrary.addBook(newBook);
// tempLibrary.showAll(allBooks);
const filtered: Book2[] = tempLibrary.findBook(allBooks, "Dac Nhan Tam");
tempLibrary.showAll(filtered);
