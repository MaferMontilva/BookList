import { Platform } from "react-native";
import { getDatabase } from "../database/database";
import { Book, NewBook } from "../types/book";

const WEB_STORAGE_KEY = "booklist_books";

const getWebBooks = (): Book[] => {
  const data = localStorage.getItem(WEB_STORAGE_KEY);

  if (data === null) {
    return [];
  }

  return JSON.parse(data) as Book[];
};

const saveWebBooks = (books: Book[]): void => {
  localStorage.setItem(WEB_STORAGE_KEY, JSON.stringify(books));
};

export const bookService = {
  // CREATE: guarda un nuevo libro
  async create(book: NewBook): Promise<number> {
    if (Platform.OS === "web") {
      const books = getWebBooks();

      const newBook: Book = {
        id: Date.now(),
        title: book.title,
        author: book.author,
        year: book.year!,
        genre: book.genre,
      };

      const updatedBooks = [...books, newBook];
      saveWebBooks(updatedBooks);

      return newBook.id;
    }

    const db = await getDatabase();

    const result = await db.runAsync(
      "INSERT INTO books(title, author, year, genre) VALUES (?, ?, ?, ?)",
      [book.title, book.author, book.year!, book.genre],
    );

    return result.lastInsertRowId;
  },

  // READ: obtiene todos los libros guardados
  async getAll(): Promise<Book[]> {
    if (Platform.OS === "web") {
      const books = getWebBooks();
      return books.sort((a, b) => a.title.localeCompare(b.title));
    }

    const db = await getDatabase();

    const books = await db.getAllAsync<Book>(
      "SELECT * FROM books ORDER BY title ASC",
    );

    return books;
  },
};
