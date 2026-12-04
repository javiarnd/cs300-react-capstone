import "../css/styles.css"; 
import { Routes, Route, Navigate } from "react-router";
import Header from "../Header.jsx";
import BookListPage from "../BookListPage.jsx";
import BookDetailPage from "../BookDetailPage.jsx";
import SearchResultPage from "../SearchResultPage.jsx";
import NotFoundPage from "../NotFoundPage.jsx";
import PlanPage from "../PlanPage.jsx";
import PlanDetailPage from "../PlanDetailPage.jsx";

export default function App() {
  return (
    <>
      <Header />
        <Routes>
          <Route path="/" element={<Navigate to="/books" replace />} />
          <Route path="/books" element={<BookListPage/>} />
          <Route path="/books/:id" element={<BookDetailPage/>} />
          <Route path="/search" element={<SearchResultPage/>} />
          <Route path="/plan" element={<PlanPage/>} />
          <Route path="/plan/:new" element={<PlanDetailPage/>} />
          <Route path="*" element={<NotFoundPage/>} />
        </Routes>
  </>
  );
}
