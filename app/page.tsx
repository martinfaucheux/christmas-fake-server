"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (password === "azizam") {
      router.push("/server");
    } else {
      setError("Mot de passe incorrect");
      setPassword("");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-black px-4">
      <div className="w-full max-w-md">
        <div className="text-green-500 font-mono mb-6 text-center text-sm sm:text-base">
          Bienvenue sur les serveurs de AuChiotteNoel
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="border-2 border-green-500 p-3 sm:p-4">
            <label
              htmlFor="password"
              className="text-green-500 font-mono block mb-2"
            >
              Mot de passe:
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              className="w-full bg-black text-green-500 font-mono border-2 border-green-500 p-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              autoComplete="off"
            />
          </div>
          {error && (
            <div className="text-red-500 font-mono text-center">{error}</div>
          )}
          <button
            type="submit"
            className="w-full bg-green-500 text-black font-mono p-2 hover:bg-green-400 transition-colors"
          >
            Connexion
          </button>
        </form>
      </div>
    </div>
  );
}
