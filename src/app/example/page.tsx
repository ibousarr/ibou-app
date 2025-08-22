"use client"

import { useAuth } from "@clerk/nextjs"
import { FileUpload } from '@/components/web/FileUpload';

export default function Example() {
  const { isLoaded, isSignedIn, userId, sessionId } = useAuth()

  // Use `isLoaded` to check if Clerk is loaded
  if (!isLoaded) {
    return <div>Loading...</div>
  }

  // Use `isSignedIn` to check if the user is signed in
  if (!isSignedIn) {
    // You could also add a redirect to the sign-in page here
    return <div>Sign in to view this page</div>
  }

  return (
    <div>
      Hello, {userId}! Your current active session is {sessionId}.
      <p className="mt-4 text-gray-600">Upload your files here.</p>
      <p className="mt-2 text-sm text-gray-500">Supported formats: .jpg, .png, .pdf</p>
      <p className="mt-2 text-sm text-gray-500">Max file size: 10MB</p>
      <p className="mt-2 text-sm text-gray-500">Drag and drop files or click to select.</p>
      <p className="my-2 text-sm text-gray-500">Ensure your files are properly formatted before uploading.</p>
      
      <FileUpload />
    </div>
  )
}