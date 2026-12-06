export default function PlanCard({ entry, book, onRemove }) {
  return (
    <article className="plan-card">
      {book ? (
        <>
          <h2>{book.title}</h2>
          <p>Author: {book.creator}</p>
          <p>Category: {book.category}</p>
          <p>Estimated: {book.minutes} minutes</p>
        </>
      ) : (
        <h2>Book no longer available</h2>
      )}
      <p>Planned: {entry.minutes} minutes</p>
      <button type="button" onClick={() => onRemove(entry.id)}>
        {book ? `Remove Plan For ${book.title}` : "Remove Plan"}
      </button>
    </article>
  );
}