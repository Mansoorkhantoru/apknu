export interface AppItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  shortDescription: string;
  image: string;
  playStoreUrl: string;
  downloads: number;
  category: string;
  categorySlug: string;
  type: "app" | "game";
}