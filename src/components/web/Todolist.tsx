import { getTodos } from "@/app/data/todo/get-todos";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import CompleteTodo from "./complete-todo";

export async function TodoList() {
  const todos = await getTodos();
  if (todos.length === 0) {
    return <div className="text-center mt-4">No todos found. Please create one!</div>;
  }
 
  return (
    <div className="mt-8 flex flex-col gap-4">
      {todos.map((todo) => (
        <Card key={todo.id}>
          <CardHeader>
            <CardTitle className="text-2xl font-bold">{todo.title}</CardTitle>
          </CardHeader>
          <CardContent>{todo.description}</CardContent>
          <CardFooter className="flex justify-between">
            <div className="flex flex-col">
              <span className="text-sm text-gray-500">
                Created at: {new Date(todo.createdAt).toLocaleDateString()}
              </span>
              <span className={ todo.completed ?  'text-green-500 text-sm' :  'text-yellow-500 text-sm'}>
                Completed: {todo.completed ? "Yes" : "No"}
              </span>
            </div>
            <div className="mt-2 space-x-2">

              

              <button className="text-blue-500 hover:underline cursor-pointer">Edit</button>
              <button className="text-red-500 hover:underline ml-4 cursor-pointer" >
                Delete
              </button>
            </div>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
