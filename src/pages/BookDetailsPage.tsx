import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Bookmark, Calendar, Loader2, Tag } from 'lucide-react';
import type { BookDetails } from '../types/show';
import { getBookById } from '../services/tvmaze';
import { useReadingList } from '../context/ReadingListContext';

export function BookDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const [book, setBook] = useState<BookDetails | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const { toggleBook, isSaved } = useReadingList();

  useEffect(() => {
    if (!id) return;

    async function fetchDetails() {
      try {
        setLoading(true);
        setError(null);
        const data = await getBookById(id!);
        setBook(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load book details');
      } finally {
        setLoading(false);
      }
    }

    fetchDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex justify-center items-center">
        <Loader2 className="animate-spin text-indigo-500" size={44} />
      </div>
    );
  }

  if (error || !book) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 p-8">
        <div className="max-w-4xl mx-auto">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 mb-6"
          >
            <ArrowLeft size={18} />
            Back to Discover
          </Link>
          <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-lg">
            {error ?? 'Book not found'}
          </div>
        </div>
      </div>
    );
  }

  const saved = isSaved(book.id);

  const handleToggleSave = () => {
    toggleBook({
      id: book.id,
      title: book.title,
      author: 'Open Library',
      year: null,
      rating: 8.5,
      coverUrl: book.coverUrl,
    });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Back Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft size={18} />
          <span>Back to Books</span>
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 bg-slate-900/60 border border-slate-800 rounded-2xl p-6 md:p-8">
          {/* Cover Image */}
          <div className="flex justify-center">
            {book.coverUrl ? (
              <img
                src={book.coverUrl}
                alt={book.title}
                className="w-64 md:w-full rounded-xl shadow-2xl object-cover"
              />
            ) : (
              <div className="w-full h-96 bg-slate-800 rounded-xl flex items-center justify-center text-slate-400">
                No Cover Available
              </div>
            )}
          </div>

          {/* Book Metadata & Description */}
          <div className="md:col-span-2 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <h1 className="text-3xl font-bold text-white leading-tight">{book.title}</h1>
                <button
                  onClick={handleToggleSave}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    saved
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                  }`}
                >
                  <Bookmark size={16} className={saved ? 'fill-white' : ''} />
                  <span>{saved ? 'Saved in Reading List' : 'Save to Reading List'}</span>
                </button>
              </div>

              <div className="flex items-center gap-2 text-slate-400 text-sm mt-3">
                <Calendar size={16} className="text-indigo-400" />
                <span>First Published: {book.firstPublishDate}</span>
              </div>

              <div className="mt-6">
                <h2 className="text-sm uppercase tracking-wider text-slate-400 font-semibold mb-2">
                  Synopsis
                </h2>
                <p className="text-slate-300 leading-relaxed whitespace-pre-line">
                  {book.description}
                </p>
              </div>

              {book.subjects.length > 0 && (
                <div className="mt-6">
                  <h2 className="text-sm uppercase tracking-wider text-slate-400 font-semibold mb-3 flex items-center gap-1.5">
                    <Tag size={14} className="text-indigo-400" />
                    Subjects & Themes
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {book.subjects.map((subject) => (
                      <span
                        key={subject}
                        className="bg-slate-800 text-slate-300 text-xs px-3 py-1 rounded-full border border-slate-700"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
