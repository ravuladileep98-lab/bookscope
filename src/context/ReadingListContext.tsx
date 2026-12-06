import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { Show } from '../types/show';

interface ReadingListContextType {
  readingList: Show[];
  toggleBook: (book: Show) => void;
  isSaved: (id: string) => boolean;
}

const ReadingListContext = createContext<ReadingListContextType | undefined>(undefined);

const STORAGE_KEY = 'bookscope_reading_list';

export function ReadingListProvider({ children }: { children: ReactNode }) {
  // Lazy initializer reads localStorage only once on initial mount
  const [readingList, setReadingList] = useState<Show[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Sync changes to localStorage whenever readingList updates
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(readingList));
  }, [readingList]);

  const toggleBook = (book: Show) => {
    setReadingList((prev) => {
      const exists = prev.some((item) => item.id === book.id);
      return exists ? prev.filter((item) => item.id !== book.id) : [...prev, book];
    });
  };

  const isSaved = (id: string) => readingList.some((item) => item.id === id);

  return (
    <ReadingListContext.Provider value={{ readingList, toggleBook, isSaved }}>
      {children}
    </ReadingListContext.Provider>
  );
}

// Custom hook for clean consumption + null-safety check
export function useReadingList() {
  const context = useContext(ReadingListContext);
  if (!context) {
    throw new Error('useReadingList must be used within a ReadingListProvider');
  }
  return context;
}
