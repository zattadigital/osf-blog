import { prisma } from "@/lib/prisma";
import Link from "next/link";
import BlogFilters from "@/components/BlogFilters";
import RecentPosts from "@/components/RecentPosts";
import { Prisma } from "@prisma/client";
import { formatDate } from "@/lib/utils";
import Image from "next/image";

async function getCategories() {
  return prisma.category.findMany({
    orderBy: {
      name: 'asc'
    }
  });
}

async function getRecentPosts() {
  return prisma.post.findMany({
    where: {
      published: true,
    },
    select: {
      id: true,
      title: true,
      createdAt: true,
      category: {
        select: {
          name: true,
        },
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
    take: 5,
  });
}

async function getBlogPosts(searchParams: { search?: string; category?: string }) {
  const where: Prisma.PostWhereInput = {
    published: true,
    ...(searchParams.search ? {
      OR: [
        { title: { contains: searchParams.search, mode: 'insensitive' as Prisma.QueryMode } },
        { content: { contains: searchParams.search, mode: 'insensitive' as Prisma.QueryMode } },
      ],
    } : {}),
    ...(searchParams.category ? {
      category: {
        id: searchParams.category
      }
    } : {})
  };

  const posts = await prisma.post.findMany({
    where,
    include: {
      author: {
        select: {
          name: true,
          image: true,
        },
      },
      category: {
        select: {
          id: true,
          name: true,
        },
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
  }) as (Prisma.PostGetPayload<{
    include: {
      author: {
        select: {
          name: true;
          image: true;
        };
      };
      category: {
        select: {
          id: true;
          name: true;
        };
      };
    };
  }>)[];

  return posts;
}

export default async function BlogPage({
  searchParams,
}: {
  searchParams: { search?: string; category?: string };
}) {
  const [categories, posts, recentPosts] = await Promise.all([
    getCategories(),
    getBlogPosts(searchParams),
    getRecentPosts(),
  ]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
              Blog do OSF
            </h1>
            <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-500 sm:mt-4">
              Tutoriais, passo-a-passo e dicas para implementações em OSF.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:flex-1">
            <div className="mb-8">
              <BlogFilters categories={categories} />
            </div>
            
            {posts.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-lg shadow-sm">
                <svg
                  className="mx-auto h-12 w-12 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M12 12h.01M12 14h.01M12 16h.01M12 18h.01M12 20h.01M12 22h.01"
                  />
                </svg>
                <h3 className="mt-2 text-sm font-medium text-gray-900">Nenhum post encontrado</h3>
                <p className="mt-1 text-sm text-gray-500">Nenhum post corresponde aos seus critérios de busca.</p>
              </div>
            ) : (
              <div className="grid gap-8 md:grid-cols-2">
                {posts.map((post) => (
                  <article
                    key={post.id}
                    className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden flex flex-col"
                  >
                    <div className="p-6 flex-1">
                      <div className="flex items-center gap-2 mb-4">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-50 text-blue-700">
                          {post.category.name}
                        </span>
                        <time className="text-sm text-gray-500" dateTime={post.createdAt.toISOString()}>
                          {formatDate(post.createdAt)}
                        </time>
                      </div>

                      <Link href={`/blog/${post.id}`}>
                        <h2 className="text-xl font-bold text-gray-900 mb-3 hover:text-blue-600 line-clamp-2">
                          {post.title}
                        </h2>
                      </Link>

                      <p className="text-gray-600 mb-4 line-clamp-3">
                        {post.content.replace(/<[^>]*>/g, '')}
                      </p>

                      <div className="flex items-center mt-auto">
                        {post.author?.image ? (
                          <Image
                            src={post.author.image}
                            alt={post.author?.name ?? 'Author'}
                            width={32}
                            height={32}
                            className="h-8 w-8 rounded-full object-cover"
                          />
                        ) : (
                          <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                            <svg
                              className="h-5 w-5 text-blue-600"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                              />
                            </svg>
                          </div>
                        )}
                        <div className="ml-3">
                          <p className="text-sm font-medium text-gray-900">
                            {post.author?.name ?? 'Anonymous'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>

          <div className="lg:w-80 flex-shrink-0">
            <div className="sticky top-8">
              <RecentPosts posts={recentPosts} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 