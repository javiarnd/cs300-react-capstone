import { useEffect, useState } from "react";

const STORAGE_KEY = "reading-plan";

function loadEntries() {
  try {
    const savedPlan = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!Array.isArray(savedPlan)) return [];
    return savedPlan.filter(
      (newEntry) =>
        newEntry &&
        typeof newEntry.id === "string" &&
        typeof newEntry.bookId === "string" &&
        Number.isInteger(newEntry.minutes) &&
        newEntry.minutes > 0
    );
  } catch {
    return [];
  }
}

export function usePlan() {
  const [entries, setEntries] = useState(loadEntries);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      console.error("Could not save plan entries to localStorage.");
    }
  }, [entries]);

  function handleAddEntry({ bookId, minutes }) {
    setEntries((prev) => [...prev, { id: `plan-${Date.now()}`, bookId, minutes }]);
  }

  function handleRemoveEntry(id) {
    setEntries((prev) => prev.filter((newEntry) => newEntry.id !== id));
  }

  return { entries, handleAddEntry, handleRemoveEntry };
}