import { auth, currentUser } from "@clerk/nextjs/server";

export default async function Home() {
  const { userId } = await auth();

  // Protect the route by checking if the user is signed in
  if (!userId) {
    return <div>Sign in to view this page</div>;
  }

  // Get the Backend API User object when you need access to the user's information
  const user = await currentUser();

  return (
    <div className="flex flex-col items-center justify-center mt-10">
      <h1 className="text-4xl font-bold mb-8 font-[family-name:var(--font-geist-sans)] text-[#db8f8f]">
        Superblog
      </h1>
      <p>Welcome, {user?.firstName}!</p>
      <p className="text-teal-600">This is a protected page.</p>
      <p className="text-teal-600">
        You are signed in as {user?.emailAddresses[0]?.emailAddress}
      </p>
      <p className="text-teal-600">User ID: {userId}</p>
      <p className="text-teal-600">User Full Name: {user?.fullName}</p>
      <p className="text-teal-600">User First Name: {user?.firstName}</p>
      <p className="text-teal-600">User Last Name: {user?.lastName}</p>
      <p className="text-teal-600">User Username: {user?.username}</p>
    </div>
  );
}
