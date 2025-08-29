"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { auth, googleProvider } from "@/lib/firebaseClient";
import {
  onAuthStateChanged,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
} from "firebase/auth";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState("signin");

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      if (u) router.push("/dashboard");
    });
    return () => unsub();
  }, [router]);

  const handleGoogle = async () => {
    setError("");
    setLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
      router.push("/dashboard");
    } catch (e) {
      const msg = typeof e === 'object' && e && 'message' in e ? e.message : String(e);
      setError(String(msg));
    } finally {
      setLoading(false);
    }
  };

  const handleEmail = async () => {
    setError("");
    setLoading(true);
    try {
      if (mode === "signin") {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      } else {
        await createUserWithEmailAndPassword(auth, email.trim(), password);
      }
      router.push("/dashboard");
    } catch (e) {
      const msg = typeof e === 'object' && e && 'message' in e ? e.message : String(e);
      setError(String(msg));
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async () => {
    setError("");
    try {
      await sendPasswordResetEmail(auth, email.trim());
      alert("Password reset email sent.");
    } catch (e) {
      const msg = typeof e === 'object' && e && 'message' in e ? e.message : String(e);
      setError(String(msg));
    }
  };

  return (
    <main className="min-h-dvh bg-background text-foreground">
      <section className="container mx-auto px-6 py-12 md:py-16">
        <div className="mx-auto max-w-md rounded-xl border border-foreground/10 p-6">
          <h1 className="text-2xl font-bold">{mode === "signin" ? "Sign in" : "Create account"}</h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            {mode === "signin" ? "Welcome back" : "Start tracking your assets"}
          </p>

          {error && (
            <div className="mt-4 rounded-md border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-600 dark:text-red-400">
              {error}
            </div>
          )}

          <div className="mt-6 space-y-3">
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-md border border-foreground/20 bg-transparent px-3 py-2 text-sm outline-none focus:border-foreground/40"
            />
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-md border border-foreground/20 bg-transparent px-3 py-2 text-sm outline-none focus:border-foreground/40"
            />
            <button
              onClick={handleEmail}
              disabled={loading}
              className="w-full inline-flex items-center justify-center rounded-md bg-foreground text-background px-4 py-2 text-sm font-medium hover:opacity-90 transition disabled:opacity-50"
            >
              {loading ? "Please wait…" : mode === "signin" ? "Sign in" : "Create account"}
            </button>
            <button
              onClick={handleGoogle}
              disabled={loading}
              className="w-full inline-flex items-center justify-center rounded-md border border-foreground/20 px-4 py-2 text-sm hover:bg-foreground/5 transition disabled:opacity-50"
            >
              Continue with Google
            </button>
            <div className="flex items-center justify-between text-xs text-zinc-600 dark:text-zinc-400">
              <button onClick={handleReset} className="underline underline-offset-2">Forgot password?</button>
              <button
                onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
                className="underline underline-offset-2"
              >
                {mode === "signin" ? "Create account" : "Have an account? Sign in"}
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
