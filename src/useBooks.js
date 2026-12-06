import { useEffect, useState } from 'react';
import { cleanBook } from "./cleanBook.js";

export default function useBooks() {
  const [books, setBooks] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let ignore = false;
    setStatus("loading");

    async function loadBooks() {
      try {
        const response = await fetch(`${import.meta.env.BASE_URL}data/books.json`);
        if (!response.ok) {
          throw new Error("Could not fetch data for that resource");
        }
        const data = await response.json();
        if (ignore) return;
        const cleanedBooks = Array.isArray(data) ? data.map(cleanBook) : [];
        setBooks(cleanedBooks);
        setStatus("success");
        setError(null);
      } catch {
        if (ignore) return;
        setError("We couldn't load the books. Check your connection and try again.");
        setStatus("error");
      }
    }

    loadBooks();

    return () => {
      ignore = true;
    };
  }, [attempt]);

  return { status, books, error, retry: () => setAttempt((prev) => prev + 1) };
}