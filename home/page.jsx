"use client";

import { useSession } from "next-auth/react";


export default function HomePage() {
  const { data: session } = useSession();

  return (
    <>
    <div className="flex flex-col items-center justify-center min-h-screen gap-4">
      <h1 className="text-2xl font-bold">Welcome Home!</h1>
    </div>
    </>
  );
}
