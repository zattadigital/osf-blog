export interface User {
  id: string;
  name: string | null;
  email: string | null;
  image: string | null;
}

export interface Category {
  id: string;
  name: string;
  description: string | null;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  published: boolean;
  authorId: string;
  categoryId: string;
  viewCount: number;
  createdAt: Date;
  updatedAt: Date;
  author: User;
  category: Category;
} 