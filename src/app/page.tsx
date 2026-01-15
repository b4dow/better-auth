import { Button } from "@/components/ui/button";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import Link from "next/link";

export default async function Home() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="w-full max-w-md space-y-6 p-6">
        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-bold">Better Auth Tutorial</h1>
          <p className="text-muted-foreground">
            Learn how to implement forgot password functionality
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {!session && (
            <>
              <Button asChild>
                <Link href="/signin">Sign In</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/signup">Sign Up</Link>
              </Button>
            </>
          )}
          {session && (
            <Button asChild variant="secondary">
              <Link href="/dashboard">Dashboard (Protected)</Link>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
