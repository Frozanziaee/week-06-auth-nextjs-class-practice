"use server";

import { signIn } from "@/auth";
import { AuthError } from "next-auth";

export async function loginAction(_previousState, formData) {
  const email = formData.get("email");
  const password = formData.get("password");
  const callbackUrl = formData.get("callbackUrl") || "/dashboard";

  try {
    await signIn("credentials", {
      email,
      password,
      redirectTo: callbackUrl
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return {
        error: "Invalid email or password. Try the demo credentials."
      };
    }

    throw error;
  }
}
