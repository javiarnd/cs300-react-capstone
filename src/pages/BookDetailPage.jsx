import { useEffect, useRef } from "react";
import { useParams, Link } from "react-router";
import EmptyRequest from "../EmptyRequest.jsx";
import useBooks from "../useBooks.js";

export default function BookDetailPage() {
  const { id } = useParams();
  const headingRef = useRef(null);
  const { status, books, error, retry } = useBooks();
  const book = books.find((b) => b.id === id);

  useEffect(() => {
    headingRef.current?.focus();
  }, [id]);

  useEffect(() => {
    document.title = book ? `${book.title} | Book Details` : "Book Details | Your Reading Library";
  }, [book]);

  return (
    <main>
      <h1 ref={headingRef} tabIndex={-1}>Book Details</h1>

      {status === "loading" && <p role="status">Loading book...</p>}

      {status === "error" && (
        <div role="alert" className="request-error">
          <p>{error}</p>
          <button type="button" onClick={retry}>
            Retry
          </button>
        </div>
      )}

      {status === "success" && books.length === 0 && (
      <EmptyRequest message="No books to show"/>
      )}

      {status === "success" && books.length > 0 && !book &&(
        <section className="book-not-found">
          <h2>Book not found</h2>
            <p>We couldn't find a book with the id "{id}".</p>
          <Link to="/books">Back to all books</Link>
        </section>
      )}

      {status === "success" && book && (
        <article className="book-detail">
          <h2>{book.title}</h2>
          <p>By: {book.creator}</p>
          <p>Category: {book.category}</p>
          <p>Length: {book.minutes} minutes</p>
          <p>{book.description}</p>
          <div className="book-detail-btn-container">
          <Link to={`/plan/new?bookId=${book.id}`}>Add to plan</Link>
          <Link to="/books">Back to all books</Link>
          </div>
        </article>
      )}
    </main>
  );
}