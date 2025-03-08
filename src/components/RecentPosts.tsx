import Link from 'next/link';

interface Post {
  id: string;
  title: string;
  createdAt: Date;
  category: {
    name: string;
  };
}

interface RecentPostsProps {
  posts: Post[];
}

export default function RecentPosts({ posts }: RecentPostsProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Posts</h2>
      <div className="space-y-6">
        {posts.map((post) => (
          <article key={post.id} className="group">
            <Link href={`/blog/${post.id}`} className="block">
              <div className="flex flex-col space-y-2">
                <span className="text-xs font-medium text-blue-600 bg-blue-50 rounded-full px-2 py-1 w-fit">
                  {post.category.name}
                </span>
                <h3 className="text-base font-semibold text-gray-900 group-hover:text-blue-600 line-clamp-2">
                  {post.title}
                </h3>
                <time className="text-sm text-gray-500" dateTime={post.createdAt.toISOString()}>
                  {new Date(post.createdAt).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </time>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
} 