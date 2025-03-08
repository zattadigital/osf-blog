import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ThemeToggle } from "@/components/ThemeToggle";
import PostForm from "@/components/PostForm";
import { getServerSession } from "next-auth";
import { authConfig } from "@/auth.config";

async function getCategories() {
  return prisma.category.findMany({
    orderBy: {
      name: "asc",
    },
  });
}

export default async function CreatePost() {
  const session = await getServerSession(authConfig);

  if (!session) {
    redirect("/");
  }

  const categories = await getCategories();

  return (
    <main className="min-h-screen bg-white dark:bg-gray-900">
      <nav className="border-b border-gray-200 dark:border-gray-800">
        <div className="mx-auto flex max-w-7xl items-center justify-between p-4">
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">
            Criar novo post
          </h1>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <img
              src={session.user?.image || "/default-avatar.png"}
              alt={session.user?.name || "User"}
              className="h-8 w-8 rounded-full"
            />
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-4xl p-4">
        <PostForm categories={categories} />
      </div>
    </main>
  );
} 