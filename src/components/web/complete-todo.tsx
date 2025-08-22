"use client";

import { toggleTodoCompletion } from "@/app/actions";
import { Todo } from "@/app/generated/prisma";
import React from "react";

export default function CompleteTodo({ todo }: { todo: Todo }) {
  const handleToggleCompletion = async () => {
    const result = await toggleTodoCompletion(todo.id);
    if (result.error) {
      console.error(result.error);
    } else {
      // Optionally, you can re-fetch todos or update the UI accordingly
      console.log(result.message);
    }
  };

  return (
    <div>
      <button
        className="text-blue-500 hover:underline"
        onClick={() => handleToggleCompletion()}
      >
        {todo.completed ? "Mark as Incomplete" : "Mark as Complete"}
      </button>
    </div>
  );
}
