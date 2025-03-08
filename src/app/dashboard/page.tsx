import { getSession } from "@/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import PostListItem from "@/components/PostListItem";

async function getPosts(userId: string) {
  const posts = await prisma.post.findMany({
    where: {
      author: {
        email: userId
      }
    },
    include: {
      category: true
    },
    orderBy: {
      createdAt: 'desc'
    }
  });
  return posts;
}

export default async function DashboardPage() {
  const session = await getSession();

  if (!session?.user?.email) {
    redirect("/login");
  }

  const posts = await getPosts(session.user.email);

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Bem-vindo, {session.user?.name || 'Usuário'}!
          </h1>
          <Link
            href="/dashboard/new"
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Criar novo post
          </Link>
        </div>

        <div className="bg-white shadow rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Seus posts</h2>
          <div className="space-y-6">
            {posts.length === 0 ? (
              <p className="text-gray-600">Você ainda não criou nenhum post.</p>
            ) : (
              posts.map((post) => (
                <PostListItem key={post.id} post={post} />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
} 