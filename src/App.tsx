import { useEffect, useState } from 'react';
import { Bookmark, BookOpen, Loader2, Search, X } from 'lucide-react';
import type { Show } from './types/show';
import { getShows, searchShows } from './services/tvmaze';
import { ShowCard } from './components/ShowCard';
import { useDebounce } from './hooks/useDebounce';
import { useReadingList } from './context/ReadingListContext';

export default function App() {
  const [shows, setShows] = useState<Show[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'discover' | 'saved'>('discover');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const debouncedQuery = useDebounce(searchQuery, 500);
  const { readingList } = useReadingList();

  useEffect(() => {
    async function fetchBooks() {
      try {
        setLoading(true);
        setError(null);

        const data = debouncedQuery.trim()
          ? await searchShows(debouncedQuery.trim())
          : await getShows();

        setShows(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Something went wrong');
      } finally {
        setLoading(false);
      }
    }

    fetchBooks();
  }, [debouncedQuery]);

  const displayedBooks = activeTab === 'saved' ? readingList : shows;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center justify-between">
            <div
              onClick={() => setActiveTab('discover')}
              className="flex items-center gap-2 cursor-pointer"
            >
              <BookOpen className="text-indigo-500" size={28} />
              <h1 className="text-xl font-bold tracking-tight">BookScope</h1>
            </div>

            {/* Navigation Tabs */}
            <nav className="flex items-center gap-2 ml-6">
              <button
                onClick={() => setActiveTab('discover')}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === 'discover'
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Discover
              </button>
              <button
                onClick={() => setActiveTab('saved')}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium flex items-center gap-1.5 transition-colors ${
                  activeTab === 'saved'
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Bookmark size={15} />
                <span>Reading List</span>
                <span className="bg-slate-800 text-indigo-300 text-xs px-2 py-0.5 rounded-full">
                  {readingList.length}
                </span>
              </button>
            </nav>
          </div>

          {/* Search Input (shown on Discover tab) */}
          {activeTab === 'discover' && (
            <div className="relative w-full md:w-80">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                size={18}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search books or authors..."
                className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-9 py-2 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-6">
          {activeTab === 'saved'
            ? `My Reading List (${readingList.length})`
            : debouncedQuery.trim()
            ? `Search Results for "${debouncedQuery.trim()}"`
            : 'Featured Sci-Fi Collection'}
        </h2>

        {activeTab === 'discover' && loading && (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="animate-spin text-indigo-500" size={40} />
          </div>
        )}

        {activeTab === 'discover' && error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-lg">
            {error}
          </div>
        )}

        {(!loading || activeTab === 'saved') && !error && displayedBooks.length === 0 && (
          <div className="text-center py-20 text-slate-400">
            {activeTab === 'saved'
              ? 'Your reading list is empty. Click the bookmark icon on any book to save it!'
              : `No books found matching "${debouncedQuery}". Try another title!`}
          </div>
        )}

        {(!loading || activeTab === 'saved') && !error && displayedBooks.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {displayedBooks.map((show) => (
              <ShowCard key={show.id} show={show} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
