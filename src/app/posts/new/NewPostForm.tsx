import Form from "next/form";
import { createPost } from "@/app/data/post/create-post";


export function NewPostForm({  action,}: { action: (formData: FormData) => Promise<void> }) {
  
    // Handle form submission
    const handleSubmit = async (formData: FormData) => {
        await action(formData);
        // Revalidate the path to refresh the posts list
        // This will ensure that the new post appears in the posts list
        }
    // Define the form structure
    return (
        <Form action={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="title" className="block text-lg mb-2">
              Title
            </label>
            <input
              type="text"
              id="title"
              name="title"
              placeholder="Enter your post title"
              className="w-full px-4 py-2 border rounded-lg"
            />
          </div>
          <div>
            <label htmlFor="content" className="block text-lg mb-2">
              Content
            </label>
            <textarea
              id="content"
              name="content"
              placeholder="Write your post content here..."
              rows={6}
              className="w-full px-4 py-2 border rounded-lg"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600"
          >
            Create Post
          </button>
        </Form>
      );
  }
