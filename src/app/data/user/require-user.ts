import "server-only";

import { auth } from '@clerk/nextjs/server'
import { redirect } from "next/navigation";
import { cache } from "react";

export const requireUser = cache(async () => {
  const { userId } = await auth()

  if (!userId) {
    redirect("/api/auth/login");
  }

  return userId;
});
