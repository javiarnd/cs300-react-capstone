import { NavLink } from "react-router";

function Header() {
  return (
    <header className="site-header">
      <p className="site-title">
        Your reading journey begins <span className="emphazied-font">here.</span>
      </p>
      <div className="header-bar"></div>
      <p className="site-subtitle">Welcome to your reading library</p>
      {/* <nav aria-label="Main" className="nav-link-container">
        <NavLink to="/books">All Books</NavLink>
        <NavLink to="/search">Search</NavLink>
      </nav> */}
    </header>
  );
}

export default Header;