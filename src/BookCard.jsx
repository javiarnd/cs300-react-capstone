import { Link } from "react-router";

export default function BookCard({ book, showDescription = false }) {
  return (
    <article className="book-card">
      <h2>{book.title}</h2>
      <p>Author: {book.creator}</p>
      <p>Category: {book.category}</p>
      <p>Estimated: {book.minutes} minutes</p>
      {showDescription && <p>{book.description}</p>}
      {!showDescription && <Link to={`/books/${book.id}`}>Explore this book</Link>}
    </article>
  );
}