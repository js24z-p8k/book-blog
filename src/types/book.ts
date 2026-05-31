export interface Quote {
  id: string;
  text: string;
  page?: number;
  chapter?: string;
  addedAt: string;
}

export interface ExternalReview {
  id: string;
  source: string;
  author?: string;
  url?: string;
  content: string;
  addedAt: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  publisher?: string;
  coverUrl?: string;
  addedAt: string;
  review?: string;
  quotes: Quote[];
  externalReviews: ExternalReview[];
}
