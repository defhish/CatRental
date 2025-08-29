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
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, Mail, Lock, Globe } from "lucide-react";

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
        <div className="mx-auto max-w-md">
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">{mode === "signin" ? "Sign in" : "Create account"}</CardTitle>
              <CardDescription>
                {mode === "signin" ? "Welcome back" : "Start tracking your assets"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {error && (
                <Alert className="border-red-500/40 bg-red-500/10">
                  <AlertCircle className="h-4 w-4 text-red-600 dark:text-red-400" />
                  <AlertDescription className="text-red-600 dark:text-red-400">
                    {error}
                  </AlertDescription>
                </Alert>
              )}

              <div className="space-y-3">
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Button
                  onClick={handleEmail}
                  disabled={loading}
                  className="w-full"
                >
                  {loading ? "Please wait…" : mode === "signin" ? "Sign in" : "Create account"}
                </Button>
                <Button
                  onClick={handleGoogle}
                  disabled={loading}
                  variant="outline"
                  className="w-full"
                >
                  <Globe className="h-4 w-4 mr-2" />
                  Continue with Google
                </Button>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <button onClick={handleReset} className="underline underline-offset-2 hover:text-foreground">
                    Forgot password?
                  </button>
                  <button
                    onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
                    className="underline underline-offset-2 hover:text-foreground"
                  >
                    {mode === "signin" ? "Create account" : "Have an account? Sign in"}
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
