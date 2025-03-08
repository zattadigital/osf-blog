import { NextResponse } from 'next/server';
import { getSession } from '@/auth';
import { prisma } from '@/lib/prisma';

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getSession();

    if (!session?.user?.email) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    const post = await prisma.post.findUnique({
      where: { id: params.id },
      include: { author: true },
    });

    if (!post) {
      return new NextResponse('Post not found', { status: 404 });
    }

    if (post.author.email !== session.user.email) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    await prisma.post.delete({
      where: { id: params.id },
    });

    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error('Error deleting post:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getSession();

    if (!session?.user?.email) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const post = await prisma.post.findUnique({
      where: { id: params.id },
      include: {
        author: {
          select: {
            email: true
          }
        }
      }
    });

    if (!post) {
      return new NextResponse("Post not found", { status: 404 });
    }

    if (post.author.email !== session.user.email) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const body = await request.json();
    const { title, content, categoryId } = body;

    if (!title || !content || !categoryId) {
      return new NextResponse("Missing required fields", { status: 400 });
    }

    const updatedPost = await prisma.post.update({
      where: { id: params.id },
      data: {
        title,
        content,
        categoryId,
      },
    });

    return NextResponse.json(updatedPost);
  } catch (error) {
    console.error("[POST_UPDATE]", error);
    return new NextResponse("Internal error", { status: 500 });
  }
} 