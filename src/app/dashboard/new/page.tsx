import { getSession } from "@/auth";
import { redirect } from "next/navigation";
import CreatePostForm from "@/components/CreatePostForm";
import Link from "next/link";

export default async function NewPostPage() {
  const session = await getSession();

  if (!session?.user?.email) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">Criar novo post</h1>
          <Link
            href="/dashboard"
            className="text-blue-600 hover:text-blue-800"
          >
            Voltar para o painel
          </Link>
        </div>
        
        <div className="bg-white shadow rounded-lg p-6">
          <CreatePostForm />
        </div>
      </div>
    </div>
  );
} 