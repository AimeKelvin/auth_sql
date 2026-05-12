import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiRequest } from "../api/client";

export default function Register({ setUser }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const data = await apiRequest("/auth/register", {
        method: "POST",
        body: JSON.stringify(form)
      });

      setUser(data.user);
      navigate("/dashboard");
    } catch (err) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm rounded-2xl border border-black/10 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold tracking-tight">Register</h1>
        <p className="mt-1 text-sm text-neutral-500">Create a simple account.</p>

        <div className="mt-6 space-y-4">
          <input
            name="username"
            value={form.username}
            onChange={handleChange}
            placeholder="Username"
            className="w-full rounded-xl border border-black/10 px-4 py-3 outline-none focus:border-black"
          />
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
            className="w-full rounded-xl border border-black/10 px-4 py-3 outline-none focus:border-black"
          />
        </div>

        {message && <p className="mt-4 text-sm text-red-600">{message}</p>}

        <button disabled={loading} className="mt-6 w-full rounded-xl bg-black px-4 py-3 font-semibold text-white disabled:opacity-60">
          {loading ? "Creating account..." : "Register"}
        </button>

        <p className="mt-4 text-center text-sm text-neutral-500">
          Already have an account? <Link to="/login" className="font-semibold text-black">Login</Link>
        </p>
      </form>
    </main>
  );
}
