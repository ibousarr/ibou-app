import "server-only";

import prisma from "@/lib/prisma";
import { auth, clerkClient } from "@clerk/nextjs/server";
import { z } from "zod";
import { createPostSchema } from "@/lib/zodSchemas";

export async function createPost(formData: FormData) {
  const { userId } = await auth();

  const client = await clerkClient();
  const user = await client.users.getUser(userId as string);

  const role = user.publicMetadata?.role || "user";

  if (role !== "admin" && role !== "editor") {
    throw new Error("Unauthorized: You do not have permission to create posts");
  }
  if (!userId) {
    throw new Error("Unauthorized: No user is logged in");
  }

  const validatedFields = createPostSchema.safeParse({
    title: formData.get("title"),
    content: formData.get("content"),
  });

  const post = await prisma.post.create({
    data: {
      title: validatedFields.data?.title as string,
      content: validatedFields.data?.content as string,
      authorId: userId,
      published: true, // Assuming you want to publish the post immediately
    },
  });
  return post;
}
