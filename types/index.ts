export type JournalEntry = {
  id: string;
  createdAt: number;
  photoUri: string;
  caption?: string;
  weatherSummary?: string;
  locationSummary?: string;
};
