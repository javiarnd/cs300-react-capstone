import { useEffect, useRef } from "react";
import { Link } from "react-router";

export default function NotFoundPage() {
  const headingRef = useRef(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  useEffect(() => {
    document.title = "Page not found | Your Reading Library";
  }, []);

  return (
      <main>
        <h1 ref={headingRef} tabIndex={-1}>Page Not Found</h1>
        <section className="not-found">
          <p>We couldn't find that page.</p>
          <Link to="/books">Back to all books</Link>
        </section>
      </main>
  );
}