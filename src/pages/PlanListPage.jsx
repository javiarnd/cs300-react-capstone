import { useEffect, useRef } from "react";
import { Link } from "react-router";
import PlanList from "../PlanList.jsx";
import EmptyRequest from "../EmptyRequest.jsx";
import useBooks from "../useBooks.js";

export default function PlanListPage({ entries, onRemove }) {
  const headingRef = useRef(null);
  const { status, books, error, retry } = useBooks();

  useEffect(() => {
    headingRef.current?.focus();
    document.title = entries.length === 1 ? "My Plan | Your Reading Library" : "My Plans | Your Reading Library";
  }, [entries.length]);

  const totalMinutes = entries.reduce((sum, entry) => sum + entry.minutes, 0);

  return (
    <main>
      <h1 ref={headingRef} tabIndex={-1}>{entries.length === 1 ? "My Plan" : "My Plans"}</h1>

      {entries.length > 0 && status === "loading" && <p role="status">Loading your plans...</p>}

      {entries.length === 0 && (
        <>
          <EmptyRequest message="Your plan is empty." />
          <p><Link to="/plan/new">Add a book to your plan</Link></p>
        </>
      )}

      {entries.length > 0 && status === "error" && (
        <div role="alert" className="request-error">
          <p>{error}</p>
          <button type="button" onClick={retry}>Retry</button>
        </div>
      )}

      {entries.length > 0 && status === "success" && (
        <>
          <p>Total planned: {totalMinutes} minutes</p>
          <PlanList entries={entries} books={books} onRemove={onRemove} />
        </>
      )}
    </main>
  );
}