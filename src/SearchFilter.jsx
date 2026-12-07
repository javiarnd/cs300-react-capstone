function SearchFilter({ q, handleSubmit }) {
  return (
    <form className="search-filter" onSubmit={handleSubmit} role="search">
      <label htmlFor="search-input">Search by title, author, or category 🔎</label>
      <input id="search-input" name="q" type="search" defaultValue={q} />
      <button type="submit">Search</button>
    </form>
  );
}

export default SearchFilter;