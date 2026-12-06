import { useEffect, useRef } from "react";
import BookList from "../BookList.jsx";
import EmptyRequest from "../EmptyRequest.jsx";
import useBooks from "../useBooks.js";

export default function BookListPage() {
  const headingRef = useRef(null);
  const { status, books, error, retry } = useBooks();
  
  useEffect(() => {
    headingRef.current?.focus();
    document.title = "All Books | Your Reading Library";
  }, []);
  
  return (
     <main>
      <h1 ref={headingRef} tabIndex={-1}>All Books</h1>
      
      {status === "loading" && <p role="status">Loading books...</p>}

      {status === "success" && books.length === 0 && (
        <>
        <EmptyRequest message="No books to show."/>
        </>
      )}

      {status === "error" && (
        <div role="alert" className="request-error">
          <p>{error}</p>
          <button type="button" onClick={retry}>
            Retry
          </button>
        </div>
      )}

      {status === "success" && books.length > 0 && (
        <BookList books={books} />
      )}
    </main>
  );
}