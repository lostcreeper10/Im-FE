"use client";
import Navigation from "./components/navigation";

export default function AboutPage() {
  return (
    <>
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-50">
      <h1 className="text-3xl font-bold mb-4">About CREEPERS</h1>
      <p className="max-w-2xl text-center text-gray-700">
        CREEPERS is an innovative web application designed to provide a seamless
        user experience for managing your profile, pets, and personal preferences.
        Our goal is to create an engaging and user-friendly platform that combines
        efficiency with modern design.
      </p>
      <p className="max-w-2xl text-center text-gray-700 mt-4">
        Our team is dedicated to continuous improvement and delivering new features
        to enhance your experience. Thank you for being a part of CREEPERS!
      </p>
    </div>
    </>
  );
}
