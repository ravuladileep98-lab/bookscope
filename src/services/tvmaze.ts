import type { Show, BookDetails } from '../types/show';

const BASE_URL = ['https://', 'openlibrary.org'].join('');
const COVERS_URL = ['https://', 'covers.', 'openlibrary.org/b/id'].join('');

export async function getShows(): Promise<Show[]> {
  const response = await fetch(`${BASE_URL}/subjects/science_fiction.json?limit=24`);
  if (!response.ok) {
    throw new Error('Failed to fetch books');
  }
  const result = await response.json();

  return result.works.map((work: any) => ({
    id: work.key.replace('/works/', ''),
    title: work.title,
    author: work.authors?.[0]?.name ?? 'Unknown Author',
    year: work.first_publish_year ?? null,
    rating: work.edition_count
      ? Number(Math.min(9.8, 7.2 + work.edition_count / 120).toFixed(1))
      : 8.1,
    coverUrl: work.cover_id ? `${COVERS_URL}/${work.cover_id}-L.jpg` : null,
  }));
}

export async function searchShows(query: string): Promise<Show[]> {
  const response = await fetch(
    `${BASE_URL}/search.json?q=${encodeURIComponent(query)}&limit=24`
  );
  if (!response.ok) {
    throw new Error('Failed to search books');
  }
  const result = await response.json();

  return result.docs.map((doc: any) => ({
    id: doc.key.replace('/works/', ''),
    title: doc.title,
    author: doc.author_name?.[0] ?? 'Unknown Author',
    year: doc.first_publish_year ?? null,
    rating: doc.ratings_average ? Number((doc.ratings_average * 2).toFixed(1)) : 8.0,
    coverUrl: doc.cover_i ? `${COVERS_URL}/${doc.cover_i}-L.jpg` : null,
  }));
}

export async function getBookById(id: string): Promise<BookDetails> {
  const response = await fetch(`${BASE_URL}/works/${id}.json`);
  if (!response.ok) {
    throw new Error('Book details not found');
  }
  const data = await response.json();

  // Open Library descriptions can be either a plain string or { value: string }
  const rawDescription =
    typeof data.description === 'string'
      ? data.description
      : data.description?.value ?? 'No description available for this title.';

  const coverId = Array.isArray(data.covers) && data.covers.length > 0 ? data.covers[0] : null;

  return {
    id,
    title: data.title ?? 'Untitled Book',
    description: rawDescription,
    subjects: Array.isArray(data.subjects) ? data.subjects.slice(0, 8) : [],
    firstPublishDate: data.first_publish_date ?? 'Unknown',
    coverUrl: coverId ? `${COVERS_URL}/${coverId}-L.jpg` : null,
  };
}
