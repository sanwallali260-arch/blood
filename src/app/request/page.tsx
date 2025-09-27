"use client";

import { useState } from "react";

export default function RequestPage() {
  const [name, setName] = useState("");
  const [blood, setBlood] = useState("");
  const [location, setLocation] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Request submitted for ${blood} blood at ${location} by ${name}`);
    setName("");
    setBlood("");
    setLocation("");
  };

  return (
    <section className="max-w-xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center">Request Blood</h2>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 rounded w-full"
          required
        />
        <input
          type="text"
          placeholder="Blood Group (e.g., A+)"
          value={blood}
          onChange={(e) => setBlood(e.target.value)}
          className="border p-2 rounded w-full"
          required
        />
        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="border p-2 rounded w-full"
          required
        />
        <button
          type="submit"
          className="bg-red-600 text-white px-4 py-2 rounded w-full"
        >
          Submit Request
        </button>
      </form>
    </section>
  );
}
