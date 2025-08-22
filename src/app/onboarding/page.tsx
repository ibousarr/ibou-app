"use client";

import * as React from "react";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { completeOnboarding } from "./_actions";
import { ApplicationForm } from "@/components/features/applications/contact-form";

export default function OnboardingComponent() {
  const [error, setError] = React.useState("");
  const { user } = useUser();
  const router = useRouter();

  const handleSubmit = async (formData: FormData) => {
    const res = await completeOnboarding(formData);
    if (res?.message) {
      // Reloads the user's data from the Clerk API
      await user?.reload();
      router.push("/");
    }
    if (res?.error) {
      setError(res?.error);
    }
  };
  return (
    <div>
      <h1 className="text-2xl font-bold text-center">Welcome</h1>
      <p className="text-center text-gray-600">Please complete your onboarding process.</p>
      {error && <p className="text-red-500 text-center">{error}</p>}
      <ApplicationForm />
    </div>
  );
}
