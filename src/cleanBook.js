export function cleanBook(book) {
  const text = (value, fallback) =>
    typeof value === "string" && value.trim() ? value.trim() : fallback;

  return {
    ...book,
    title: text(book.title, "Untitled book"),
    creator: text(book.creator, "Unknown author"),
    category: text(book.category, "Uncategorized"),
    description: text(book.description, "No description available."),
    minutes: typeof book.minutes === "number" && Number.isFinite(book.minutes) && book.minutes > 0 ? book.minutes : 0
  };
}