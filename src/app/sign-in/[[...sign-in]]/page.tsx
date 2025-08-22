import { SignIn } from '@clerk/nextjs'

export default function Page() {
  return (
    <div className="flex flex-col items-center justify-center max-h-screen bg-gray-100 dark:bg-gray-900 p-6">
      <h1 className="text-2xl font-bold">Welcome to the Sign In Page</h1>
      <p className="text-gray-600">Please sign in to continue.</p>
      

  <SignIn />
    </div>

)
}