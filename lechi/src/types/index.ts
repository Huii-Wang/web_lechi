export interface Chip {
  id: string;
  name: string;
  category: string;
  description: string;
  specs?: string[];
}

export interface Solution {
  id: string;
  title: string;
  category: string;
  description: string;
  chipIds?: string[];
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  excerpt: string;
}
