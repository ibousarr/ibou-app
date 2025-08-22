"use server";

import prisma  from "@/lib/prisma";
import { createTodoSchema, CreateTodoType } from "@/lib/zodSchemas";
import { revalidatePath } from "next/cache";
import { requireUser } from "./data/user/require-user";

export async function createTodo(data: CreateTodoType) {
  const result = createTodoSchema.safeParse(data);
  const userId = await requireUser();
  if (!result.success) {
    return { error: result.error.message };
  }

  await prisma.todo.create({
    data: {
      title: result.data.title,
      description: result.data.description,
      userId: userId // Ensure userId is passed correctly
      
    },
  });
  revalidatePath("/todos");
  // Optionally, you can return the created todo or any other relevant data
  return { success: true, message: "Todo created successfully" };
}

export async function toggleTodoCompletion(id: string) {
  const userId = await requireUser();
  const todo = await prisma.todo.findUnique({
    where: { id, userId },
  });

  if (!todo) {
    return { error: "Todo not found or you do not have permission to modify it." };
  }

  const updatedTodo = await prisma.todo.update({
    where: { id },
    data: { completed: !todo.completed },
  });

  revalidatePath("/todos");
  return { success: true, message: "Todo completion toggled successfully", todo: updatedTodo };
}


