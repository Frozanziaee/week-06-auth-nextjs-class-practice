import { auth } from "@/auth";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await auth();

  if (!session?.user) {
    return NextResponse.json(
      { message: "You must be signed in to access this API route." },
      { status: 401 }
    );
  }

  return NextResponse.json({
    message: "This data came from a protected Next.js Route Handler.",
    user: session.user
  });
}
