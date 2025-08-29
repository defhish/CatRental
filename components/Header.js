"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/firebaseClient";
import { onAuthStateChanged, signOut } from "firebase/auth";

export default function Header() {
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, setUser);
    return () => unsub();
  }, []);

  const isAuthed = !!user;

  const guardClick = (e) => {
    if (!isAuthed) {
      e.preventDefault();
      router.push('/login');
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } finally {
      router.push('/');
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-foreground/10 bg-background/80 backdrop-blur">
      <div className="container mx-auto px-6 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-md bg-foreground text-background grid place-items-center text-sm font-bold">SR</div>
          <span className="text-sm md:text-base font-semibold">Smart Asset Rental Tracking System</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm text-zinc-600 dark:text-zinc-400">
          <Link href="/dashboard" onClick={guardClick} className={`hover:text-foreground transition ${!isAuthed ? 'opacity-50' : ''}`}>Dashboard</Link>
          <Link href="/properties" onClick={guardClick} className={`hover:text-foreground transition ${!isAuthed ? 'opacity-50' : ''}`}>Assets</Link>
          <Link href="/rentals" onClick={guardClick} className={`hover:text-foreground transition ${!isAuthed ? 'opacity-50' : ''}`}>Rentals</Link>
          <Link href="/tenants" onClick={guardClick} className={`hover:text-foreground transition ${!isAuthed ? 'opacity-50' : ''}`}>Customers</Link>
          <Link href="/forecast" onClick={guardClick} className={`hover:text-foreground transition ${!isAuthed ? 'opacity-50' : ''}`}>Forecast</Link>
          <Link href="/insights" onClick={guardClick} className={`hover:text-foreground transition ${!isAuthed ? 'opacity-50' : ''}`}>Insights</Link>
        </nav>
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="hidden sm:inline text-xs md:text-sm">{user.email}</span>
              <button onClick={handleSignOut} className="inline-flex items-center justify-center rounded-md border border-foreground/20 px-3 py-1.5 text-xs md:text-sm hover:bg-foreground/5 transition">Sign out</button>
            </>
          ) : (
            <Link href="/login" className="inline-flex items-center justify-center rounded-md border border-foreground/20 px-3 py-1.5 text-xs md:text-sm hover:bg-foreground/5 transition">Sign in</Link>
          )}
        </div>
      </div>
    </header>
  );
}


