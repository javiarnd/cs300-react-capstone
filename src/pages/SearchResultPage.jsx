import { useEffect, useRef } from "react";
import { useSearchParams } from "react-router";
import BookList from "../BookList.jsx";
import EmptyRequest from "../EmptyRequest.jsx";
import SearchFilter from "../SearchFilter.jsx";
import useBooks from "../useBooks.js";

export default function SearchResultPage() {
  const headingRef = useRef(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const { status, books, error, retry } = useBooks();
  const q = searchParams.get("q") ?? "";

  useEffect(() => {
    headingRef.current?.focus();
    document.title = q ? `Search: ${q} | Book Search` : "Search | Your Reading Library";
  }, [q]);

  const query = q.trim().toLowerCase();
  const matches = books.filter((book) => 
    (book.title || '').toLowerCase().includes(query) ||
    (book.creator || '').toLowerCase().includes(query) ||
    (book.category || '').toLowerCase().includes(query)
  );

  function handleSubmit(event) {
    event.preventDefault();
    const value = new FormData(event.currentTarget).get("q").trim();
    setSearchParams(value ? { q: value } : {});
  }
  
  return (
    <main>
      <h1 ref={headingRef} tabIndex={-1}>Search Results</h1>
      
      <SearchFilter key={q} q={q} handleSubmit={handleSubmit} />

      {status === "loading" && <p role="status">Loading books...</p>}

      {status === "error" && (
        <div role="alert" className="request-error">
          <p>{error}</p>
          <button type="button" onClick={retry} >
            Retry
          </button>
        </div>
      )}

      {status === "success" && books.length === 0 && (
        <EmptyRequest message="No books to show." />
      )}

      {status === "success" && books.length > 0 && matches.length === 0 && (
        <EmptyRequest message={`No books match "${q}".`} />
      )}

      {status === "success" && matches.length > 0 && (
        <BookList books={matches} />
      )}
    </main>
  );
}