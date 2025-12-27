"use client";

import { useState } from "react";
import { signup } from "@/services/api";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("viewer");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const submit = async () => {
    setMessage("");
    setError("");

    try {
      await signup({
        email,
        password,
        role,
      });

      setMessage("Account created successfully. Redirecting to login...");
      setTimeout(() => {
        window.location.href = "/login";
      }, 1500);
    } catch (e) {
      console.error("Signup Axios error:", {
        status: e.response?.status,
        data: e.response?.data,
      });
    
      setError(
        e.response?.data?.message ||
        JSON.stringify(e.response?.data) ||
        "Signup failed"
      );
    }
    
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="bg-white p-8 rounded-2xl shadow w-96 space-y-4">
        <h1 className="text-2xl font-bold text-center">
          Create Account
        </h1>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-3 rounded-xl"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border p-3 rounded-xl"
        />

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full border p-3 rounded-xl"
        >
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>

        <button
          onClick={submit}
          className="w-full bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 transition"
        >
          Sign Up
        </button>

        {message && (
          <p className="text-green-600 text-center text-sm">
            {message}
          </p>
        )}

        {error && (
          <p className="text-red-600 text-center text-sm">
            {error}
          </p>
        )}

        <p className="text-center text-sm">
          Already have an account?{" "}
          <a
            href="/login"
            className="text-indigo-600 font-medium"
          >
            Login
          </a>
        </p>
      </div>
    </div>
  );
}