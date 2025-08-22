"use client";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useTransition } from "react";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createTodoSchema, CreateTodoType } from "@/lib/zodSchemas";
import { createTodo } from "@/app/actions";

export function TodoForm() {
  const [pending, startTransition] = useTransition();

  // 1. Define your form.
  const form = useForm<CreateTodoType>({
    resolver: zodResolver(createTodoSchema),
    mode: "onSubmit",
      defaultValues: {
      description: "",
      title: "",
      userId: "", // Assuming userId is required, you can set a default or leave it empty
    },
  });

  // 2. Define a submit handler.
  function onSubmit(values: CreateTodoType) {
    startTransition(async () => {
      await createTodo(values);
      form.reset();
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title</FormLabel>
              <FormControl>
                <Input placeholder="Enter your title" {...field} />
              </FormControl>

              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Content</FormLabel>
              <FormControl>
                <Textarea placeholder="Enter your content" {...field} />
              </FormControl>

              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" disabled={pending}>
          {pending ? "Creating..." : "Submit"}
        </Button>
      </form>
    </Form>
  );
}
