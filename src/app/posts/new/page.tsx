import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createPost } from "@/app/data/post/create-post";
import { NewPostForm } from "./NewPostForm";

export default async function NewPost() {
  
  const handleSubmit = async (formData: FormData) => {
    const post = await createPost(formData);
    if (!post) {
      throw new Error("Failed to create post");
    }
    // Revalidate the path to update the posts list
    await revalidatePath("/posts");
 
    redirect("/posts");
  }

  return (
    <div className="bg-white py-4 sm:py-32 dark:bg-gray-900">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <h2 className="text-4xl font-semibold tracking-tight text-pretty text-gray-900 sm:text-5xl dark:text-white">
            Create a New Post
          </h2>
          <p className="mt-2 text-lg/8 text-gray-600 dark:text-gray-300">
            Share your thoughts with the world.
          </p>
        </div>
      </div>
      <NewPostForm action={handleSubmit} />
    </div>
  );
}
