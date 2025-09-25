"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [codeSent, setCodeSent] = useState(false);
  const [verificationCode, setVerificationCode] = useState("");
  const [inputCode, setInputCode] = useState("");
  const [message, setMessage] = useState("");
  const router = useRouter();

  // Hardcoded email for demo
  const HARD_EMAIL = "jameboy@gmail.com";

  const handleSendCode = (e) => {
    e.preventDefault();
    if (!email) {
      setMessage("Please enter your email.");
      return;
    }

    if (email !== HARD_EMAIL) {
      setMessage("Email not found.");
      return;
    }

    // Generate a simple 6-digit code
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setVerificationCode(code);
    setCodeSent(true);

    // In real app: send email via API (Gmail/SendGrid)
    console.log(`Verification code for ${email}: ${code}`);

    setMessage("A verification code has been sent to your email.");
  };

  const handleVerifyCode = (e) => {
    e.preventDefault();
    if (inputCode === verificationCode) {
      router.push("/user-onboarding"); // redirect after successful verification
    } else {
      setMessage("Incorrect verification code.");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
      <div className="w-full max-w-md p-6 bg-white rounded shadow flex flex-col gap-4">
        <h1 className="text-2xl font-bold text-center mb-4">Forgot Password</h1>

        {!codeSent ? (
          <form onSubmit={handleSendCode} className="flex flex-col gap-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="p-2 border rounded"
            />
            <button
              type="submit"
              className="p-2 bg-blue-600 text-white rounded hover:bg-blue-700 cursor-pointer"
            >
              Send Verification Code
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyCode} className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Enter verification code"
              value={inputCode}
              onChange={(e) => setInputCode(e.target.value)}
              className="p-2 border rounded"
            />
            <button
              type="submit"
              className="p-2 bg-green-600 text-white rounded hover:bg-green-700 cursor-pointer"
            >
              Verify Code
            </button>
          </form>
        )}

        {message && <p className="text-center text-red-600">{message}</p>}

        <button
          onClick={() => router.push("/login")}
          className="text-blue-600 underline self-center mt-4 cursor-pointer"
        >
          Back to Login
        </button>
      </div>
    </div>
  );
}
