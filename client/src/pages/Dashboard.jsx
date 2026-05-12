import { apiRequest } from "../api/client";

export default function Dashboard({ user, setUser }) {
  async function handleLogout() {
    await apiRequest("/auth/logout", { method: "POST" });
    setUser(null);
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <section className="w-full max-w-xl rounded-2xl border border-black/10 bg-white p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-400">Dashboard</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight">Welcome to dashboard</h1>
        <p className="mt-2 text-neutral-600">You are logged in as {user?.Username}.</p>

        <button onClick={handleLogout} className="mt-8 rounded-xl bg-black px-5 py-3 font-semibold text-white">
          Logout
        </button>
      </section>
    </main>
  );
}
