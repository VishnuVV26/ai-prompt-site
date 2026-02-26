export interface Product {
  id: string;
  image: string;
  name: string;
  priceCents: number;
  category: string;
  subCategory: string;
  keywords: string[];
  description: string;
  rating: {
    stars: number;
    count: number;
  };
}