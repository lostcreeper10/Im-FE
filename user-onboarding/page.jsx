"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function UserOnboardPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [pet, setPet] = useState("");
  const [error, setError] = useState(""); 
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!firstName || !lastName || !pet) {
      setError("Please fill in all fields.");
      return;
    }

    setError(""); // clear previous error
    // save profile data (could be to database)
    console.log({ firstName, lastName, pet });
    // redirect to home
    router.push("/home");
  };

  return (
    <div className="flex min-h-screen items-center justify-center">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-80">
        <input
          type="text"
          placeholder="First Name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          className="p-2 border rounded"
        />
        <input
          type="text"
          placeholder="Last Name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          className="p-2 border rounded"
        />
        <input
          type="text"
          placeholder="Pet"
          value={pet}
          onChange={(e) => setPet(e.target.value)}
          className="p-2 border rounded"
        />
        {error && <p className="text-red-600">{error}</p>}
        <button type="submit" className="p-2 bg-green-600 text-white rounded">
          Create
        </button>
      </form>
    </div>
  );
}
