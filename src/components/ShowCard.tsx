
import { Bookmark, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Show } from '../types/show';
import { useReadingList } from '../context/ReadingListContext';

interface ShowCardProps {
  show: Show;
}

export function ShowCard({ show }: ShowCardProps) {
  const { toggleBook, isSaved } = useReadingList();
  const saved = isSaved(show.id);

  const handleBookmarkClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    toggleBook(show);
  };

  return (
    <Link
      to={`/book/${show.id}`}
      className="bg-slate-800 rounded-xl overflow-hidden shadow-lg hover:scale-[1.02] transition-transform duration-200 flex flex-col relative group"
    >
      {/* Bookmark Toggle Button */}
      <button
        onClick={handleBookmarkClick}
        aria-label={saved ? 'Remove from reading list' : 'Save to reading list'}
        className="absolute top-3 right-3 z-10 p-2 rounded-full bg-slate-900/80 backdrop-blur border border-slate-700 hover:border-indigo-400 transition-colors"
      >
        <Bookmark
          size={18}
          className={saved ? 'fill-indigo-500 text-indigo-500' : 'text-slate-200'}
        />
      </button>

      {show.coverUrl ? (
        <img
          src={show.coverUrl}
          alt={show.title}
          className="w-full h-72 object-cover"
          loading="lazy"
        />
      ) : (
        <div className="w-full h-72 bg-slate-700 flex items-center justify-center text-slate-400 text-sm">
          No Cover Available
        </div>
      )}

      <div className="p-4 flex flex-col flex-1 justify-between">
        <div>
          <h3 className="font-semibold text-white text-lg line-clamp-1 group-hover:text-indigo-400 transition-colors">
            {show.title}
          </h3>
          <p className="text-slate-400 text-xs mt-1">
            {show.year ?? 'N/A'} • {show.author}
          </p>
        </div>

        <div className="flex items-center gap-1 mt-4 text-amber-400 text-sm font-medium">
          <Star size={16} className="fill-amber-400" />
          <span>{show.rating}</span>
        </div>
      </div>
    </Link>
  );
}
