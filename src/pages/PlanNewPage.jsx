import { useEffect, useRef } from "react";
import { useSearchParams } from "react-router";
import PlanForm from "../PlanForm.jsx";
import EmptyRequest from "../EmptyRequest.jsx";
import useBooks from "../useBooks.js";

export default function PlanNewPage({ onAddEntry }) {
  const headingRef = useRef(null);
  const [searchParams] = useSearchParams();
  const { status, books, error, retry } = useBooks();

  useEffect(() => {
    headingRef.current?.focus();
    document.title = "Add to plan | Your Reading Library";
  }, []);

  return (
    <main>
      <h1 ref={headingRef} tabIndex={-1}>Add to Plan</h1>

      {status === "loading" && <p role="status">Loading books...</p>}

      {status === "error" && (
        <div role="alert" className="request-error">
          <p>{error}</p>
          <button type="button" onClick={retry}>Retry</button>
        </div>
      )}

      {status === "success" && books.length === 0 && (
        <EmptyRequest message="No books available to plan." />
      )}

      {status === "success" && books.length > 0 && (
        <PlanForm books={books} initialBookId={searchParams.get("bookId") ?? ""} onAddEntry={onAddEntry} />
      )}
    </main>
  );
}