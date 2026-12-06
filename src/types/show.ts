export interface Show {
  id: string;
  title: string;
  author: string;
  year: number | null;
  rating: number;
  coverUrl: string | null;
}

export interface BookDetails {
  id: string;
  title: string;
  description: string;
  subjects: string[];
  firstPublishDate: string;
  coverUrl: string | null;
}
