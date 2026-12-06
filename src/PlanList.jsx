import PlanCard from "./PlanCard.jsx";

export default function PlanList({ entries, books, onRemove }) {
  return (
    <ul className="plan-list">
      {entries.map((entry) => (
        <li key={entry.id}>
          <PlanCard entry={entry} book={books.find((b) => b.id === entry.bookId)} onRemove={onRemove} />
        </li>
      ))}
    </ul>
  );
}