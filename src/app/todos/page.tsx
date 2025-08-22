import { TodoList } from "@/components/features/todos/todo-list";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { TodoForm } from "@/components/web/TodoForm";
import { Suspense } from "react";

export default async function Home() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8 mt-12">
      <h1 className="text-4xl text-center font-bold">
        Create your own Todo ✅
      </h1>

      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Create your own Todo</CardTitle>
          <CardDescription>
            This is a form that will create a todo.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <TodoForm />
        </CardContent>
      </Card>
      <Suspense
        fallback={<div className="text-center mt-4">Loading todos...</div>}
      >
        <TodoList />
      </Suspense>
    </div>
  );
}
