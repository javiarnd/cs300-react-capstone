import { NavLink } from "react-router";
import useBooks from "./useBooks.js";
import ThemeToggle from "./ThemeToggle.jsx";

function Header() {
  const { status, books } = useBooks();

  function renderBookCount() {
    if (status === "loading") {
      return <p className="count-text count-loading">Loading...</p>;
    }

    if (status === "error") {
      return <p className="count-text count-error">Book count unavailable</p>;
    }

    return (
      <p className="count-text">
        {books.length} {books.length === 1 ? "book" : "books"} in your library
      </p>
    );
  }
  
  return (
    <header className="site-header">
      <p className="site-title">
        Your reading journey begins <span className="emphazied-font">here.</span>
      </p>
      <div className="header-bar"></div>
      <p className="site-subtitle">Welcome to your reading library</p>
      <div className="live-count">
        <span className="blink-circle"></span>
        {renderBookCount()}
      </div> 
       <nav aria-label="Main" className="nav-link-container">
        <NavLink to="/books" end>All Books</NavLink>
        <NavLink to="/search">Search</NavLink>
        <NavLink to="/plan" end>All Plans</NavLink>
        <NavLink to="/plan/new">Add New Plan</NavLink>
        <ThemeToggle />
      </nav>
    </header>
  );
}

export default Header;