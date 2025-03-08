'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface Post {
  id: string;
  title: string;
  content: string;
  category: {
    name: string;
  };
}

interface PostListItemProps {
  post: Post;
}

export default function PostListItem({ post }: PostListItemProps) {
  const router = useRouter();

  async function handleDelete() {
    if (!confirm('Tem certeza que deseja deletar este post?')) {
      return;
    }

    try {
      const response = await fetch(`/api/posts/${post.id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete post');
      }

      router.refresh();
    } catch (error) {
      console.error('Error deleting post:', error);
    }
  }

  return (
    <div className="border-b border-gray-200 pb-6 last:border-0">
      <h3 className="text-lg font-medium text-gray-900">{post.title}</h3>
      <p className="text-gray-600 mt-2 line-clamp-2">{post.content}</p>
      <div className="mt-4 flex items-center justify-between">
        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
          {post.category.name}
        </span>
        <div className="flex space-x-4">
          <Link
            href={`/dashboard/edit/${post.id}`}
            className="text-blue-600 hover:text-blue-800"
          >
            Editar
          </Link>
          <button
            onClick={handleDelete}
            className="text-red-600 hover:text-red-800"
          >
            Deletar
          </button>
        </div>
      </div>
    </div>
  );
} 