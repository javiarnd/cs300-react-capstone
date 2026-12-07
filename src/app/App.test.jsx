import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import App from "./App.jsx";

const books = [
  { id: "books-01", title: "Robot Garden", creator: "Mina Reed", category: "Science fiction", minutes: 240, description: "A test book." },
  { id: "books-02", title: "River Sketches", creator: "Leo Park", category: "Art", minutes: 180, description: "Another test book." },
];

let failing = false;

beforeEach(() => {
  failing = false;
  localStorage.clear();
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => (failing ? { ok: false } : { ok: true, json: async () => books }))
  );
});

afterEach(() => vi.unstubAllGlobals());

function renderApp(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );
}

test("shows the notfound page for an unknown path", async () => {
  renderApp("/unknown");
  expect(await screen.findByRole("heading", { name: "Page Not Found" })).toBeInTheDocument();
});

test("shows the book that matches the id + message for bad id", async () => {
  const first = renderApp("/books/books-02");
  expect(await screen.findByRole("heading", { name: "River Sketches" })).toBeInTheDocument();
  first.unmount();

  renderApp("/books/zzz");
  expect(await screen.findByRole("heading", { name: "Book not found" })).toBeInTheDocument();
});

test("shows an error, then loads the books after Retry", async () => {
  failing = true;
  const user = userEvent.setup();
  renderApp("/books");

  expect(await screen.findByRole("alert")).toBeInTheDocument();
  failing = false;
  await user.click(screen.getByRole("button", { name: "Retry" }));
  expect(await screen.findByRole("heading", { name: "Robot Garden" })).toBeInTheDocument();
});

test("search filters by q param and shows a message when nothing matches", async () => {
  const first = renderApp("/search?q=robot");
  expect(await screen.findByRole("heading", { name: "Robot Garden" })).toBeInTheDocument();
  expect(screen.queryByRole("heading", { name: "River Sketches" })).not.toBeInTheDocument();
  first.unmount();

  renderApp("/search?q=zzzz");
  expect(await screen.findByText('No books match "zzzz".')).toBeInTheDocument();
});

test("the plan form rejects a missing book and invalid minutes", async () => {
  const user = userEvent.setup();
  renderApp("/plan/new");

  await screen.findByLabelText("Book");
  await user.click(screen.getByRole("button", { name: "Add Plan" }));

  expect(screen.getByText("Choose a book.")).toBeInTheDocument();
  expect(screen.getByText(/greater than 0/)).toBeInTheDocument();
});

test("a valid plan entry appears on /plan and is still there after remounting", async () => {
  const user = userEvent.setup();
  const first = renderApp("/plan/new");

  await user.selectOptions(await screen.findByLabelText("Book"), "books-01");
  await user.type(screen.getByLabelText("Planned Minutes"), "30");
  await user.click(screen.getByRole("button", { name: "Add Plan" }));

  expect(await screen.findByRole("heading", { name: "Robot Garden" })).toBeInTheDocument();
  expect(screen.getByText("Planned: 30 minutes")).toBeInTheDocument();
  first.unmount();

  renderApp("/plan");
  expect(await screen.findByRole("heading", { name: "Robot Garden" })).toBeInTheDocument();
  expect(screen.getByText("Planned: 30 minutes")).toBeInTheDocument();
});
