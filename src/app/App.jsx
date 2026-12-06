import "../css/styles.css"; 
import { Routes, Route, Navigate } from "react-router";
import Header from "../Header.jsx";
import BookListPage from "/src/pages/BookListPage.jsx";
import BookDetailPage from "/src/pages/BookDetailPage.jsx";
import SearchResultPage from "/src/pages/SearchResultPage.jsx";
import NotFoundPage from "/src/pages/NotFoundPage.jsx";
import PlanListPage from "/src/pages/PlanListPage.jsx";
import PlanNewPage from "/src/pages/PlanNewPage.jsx";
import { usePlan } from "../usePlan.js";

export default function App() {
  const { entries, handleAddEntry, handleRemoveEntry } = usePlan();

  return (
    <>
      <Header />
        <Routes>
          <Route path="/" element={<Navigate to="/books" replace />} />
          <Route path="/books" element={<BookListPage />} />
          <Route path="/books/:id" element={<BookDetailPage/>} />
          <Route path="/search" element={<SearchResultPage/>} />
          <Route path="/plan" element={<PlanListPage entries={entries} onRemove={handleRemoveEntry} />} />
          <Route path="/plan/new" element={<PlanNewPage onAddEntry={handleAddEntry} />} />
          <Route path="*" element={<NotFoundPage/>} />
        </Routes>
    </>
  );
}
