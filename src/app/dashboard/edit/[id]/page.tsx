import { getSession } from "@/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import CreatePostForm from "@/components/CreatePostForm";
import { notFound } from "next/navigation";

async function getPost(id: string) {
  const post = await prisma.post.findUnique({
    where: { id },
    include: {
      category: true,
      author: {
        select: {
          email: true
        }
      }
    }
  });
  return post;
}

export default async function EditPostPage({
  params
}: {
  params: { id: string }
}) {
  const session = await getSession();

  if (!session?.user?.email) {
    redirect("/login");
  }

  const post = await getPost(params.id);

  if (!post) {
    notFound();
  }

  // Check if the user is the author of the post
  if (post.author.email !== session.user.email) {
    redirect("/dashboard");
  }

  // Prepare the post data for the form
  const postData = {
    id: post.id,
    title: post.title,
    content: post.content,
    category: {
      id: post.category.id
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">Editar post</h1>
          <Link
            href="/dashboard"
            className="text-blue-600 hover:text-blue-800"
          >
            Voltar para o painel
          </Link>
        </div>
        
        <div className="bg-white shadow rounded-lg p-6">
          <CreatePostForm initialData={postData} />
        </div>
      </div>
    </div>
  );
} 