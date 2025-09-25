"use client";

import { useState, useEffect } from "react";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const { data: session } = useSession();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Hardcoded credentials
  const HARD_EMAIL = "jameboy@gmail.com";
  const HARD_PASSWORD = "123";

  useEffect(() => {
    if (session) {
      router.push("/user-onboarding");
    }
  }, [session, router]);

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please enter email and password.");
      return;
    }

    if (email === HARD_EMAIL && password === HARD_PASSWORD) {
      // Successful login → redirect to onboarding
      router.push("/user-onboarding");
    } else {
      setError("Invalid email or password.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="w-full max-w-md p-6 bg-white rounded shadow flex flex-col gap-4">
        <h1 className="text-2xl font-bold text-center mb-4">Login</h1>

        {/* Email/Password Form */}
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-2 border rounded"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="p-2 border rounded"
          />
          {error && <p className="text-red-600">{error}</p>}

          <button
            type="submit"
            className="p-2 bg-blue-600 text-white rounded hover:bg-blue-700 cursor-pointer"
          >
            Login
          </button>
        </form>

        {/* Forgot Password */}
        <button
          onClick={() => router.push("/forgot-password")}
          className="text-blue-600 underline self-start cursor-pointer"
        >
          Forgot Password?
        </button>

        <div className="flex items-center gap-2 my-2 cursor-pointer ">
          <hr className="flex-1 border-gray-300" />
          <span className="text-gray-400">OR</span>
          <hr className="flex-1 border-gray-300" />
        </div>

        {/* Google Sign-In */}
        <button
          onClick={() => signIn("google")}
          className="p-2 bg-red-600 text-white rounded hover:bg-red-700 cursor-pointer"
        >
          Sign in with Google
        </button>
      </div>
    </div>
  );
}
