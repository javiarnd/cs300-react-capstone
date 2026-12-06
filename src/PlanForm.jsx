import { useState } from 'react';
import { useNavigate } from "react-router";
import PlanFormInput from './PlanFormInput';

export default function PlanForm({ books, initialBookId = "", onAddEntry }) {
  const navigate = useNavigate();
  const [bookId, setBookId] = useState(
    books.some((book) => book.id === initialBookId) ? initialBookId : ""
  );
  const [minutes, setMinutes] = useState("");
  const [errors, setErrors] = useState({});

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = {};

    if (!books.some((book) => book.id === bookId)) {
      nextErrors.bookId = "Choose a book.";
    }

    const plannedMinutes = Number(minutes);
    if (!minutes.trim() || !Number.isInteger(plannedMinutes) || plannedMinutes <= 0) {
      nextErrors.minutes = "Enter a valid number of minutes greater than 0.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      document.getElementById(nextErrors.bookId ? "bookId" : "minutes")?.focus();
      return;
    }

    onAddEntry({ bookId, minutes: plannedMinutes });
    navigate("/plan");
  }

  return (
    <form className="plan-form" onSubmit={handleSubmit} noValidate>
        <h2>Add a plan to your list.</h2>
        <label htmlFor="bookId">Book</label>
            <select id="bookId" value={bookId} onChange={(event) => setBookId(event.target.value)} aria-invalid={errors.bookId ? "true" : undefined} aria-describedby={errors.bookId ? "bookId-error" : undefined}>
                <option value="">Choose a book</option>
                {books.map((book) => (
                    <option key={book.id} value={book.id}>
                        {book.title} by {book.creator} ({book.minutes} minutes)
                    </option>
                ))}
            </select>
            {errors.bookId && <p id="bookId-error" className="error">{errors.bookId}</p>}
        <br></br>
        
        <PlanFormInput id="minutes" label="Planned Minutes" type="number" value={minutes} onChange={setMinutes} error={errors.minutes} />
        
        <br></br>
        <button type="submit">Add Plan</button>
    </form>
  );
}
