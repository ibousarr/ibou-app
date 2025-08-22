import { getTodos } from "@/app/data/todo/get-todos";
import { Todo } from "@/app/generated/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export async function TodoList() {
  const todos = await getTodos();
  return (
    <div className="mt-8 flex flex-col gap-4">
      {todos.map((todo: Todo) => (
        <Card key={todo.id}>
          <CardHeader>
            <CardTitle className="text-2xl font-bold">{todo.title}</CardTitle>
          </CardHeader>
          <CardContent>{todo.description}</CardContent>
        </Card>
      ))}
    </div>
  );
}