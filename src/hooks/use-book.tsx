"use client";

import { createContext, useContext, useState, useCallback, useMemo, type ReactNode } from "react";

interface BookContextType {
  currentPage: number;
  totalPages: number;
  turnPage: (page: number) => void;
  turnNext: () => void;
  turnPrev: () => void;
}

const BookContext = createContext<BookContextType | null>(null);

export const useBook = () => {
  const context = useContext(BookContext);
  if (!context) {
    throw new Error("useBook must be used within a BookProvider");
  }
  return context;
};

interface BookProviderProps {
  children: ReactNode;
  numPages: number;
}

export const BookProvider = ({ children, numPages }: BookProviderProps) => {
  const [currentPage, setCurrentPage] = useState(0);

  const turnPage = useCallback((page: number) => {
    if (page >= 0 && page < numPages) {
      setCurrentPage(page);
    }
  }, [numPages]);

  const turnNext = useCallback(() => {
    if (currentPage < numPages - 1) {
      turnPage(currentPage + 1);
    }
  }, [currentPage, numPages, turnPage]);

  const turnPrev = useCallback(() => {
    if (currentPage > 0) {
      turnPage(currentPage - 1);
    }
  }, [currentPage, turnPage]);

  const value = useMemo(() => ({
    currentPage,
    totalPages: numPages,
    turnPage,
    turnNext,
    turnPrev,
  }), [currentPage, numPages, turnPage, turnNext, turnPrev]);

  return (
    <BookContext.Provider value={value}>
      {children}
    </BookContext.Provider>
  );
};
