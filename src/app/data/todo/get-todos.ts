import "server-only";

import prisma  from "@/lib/prisma";
import { requireUser } from "../user/require-user";

export async function getTodos() {
  

  const userId = await requireUser()  
  const todos = await prisma.todo.findMany({
    where: {
      userId: userId,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
  return todos;
}