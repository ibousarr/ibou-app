import "server-only";

import prisma from "@/lib/prisma";
import { requireUser } from "../user/require-user";

export async function getPosts() {
  const userId = await requireUser();
  const posts = await prisma.post.findMany({
    where: {
      authorId: userId,
      published: true,
    },
    include: {
        author: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
  return posts;
}

export async function getAllPosts() {
  const posts = await prisma.post.findMany({
    include: {
        author: true,
    },
    orderBy: {
      createdAt: "desc",
    }
    });
    return posts;
}