"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/firebaseClient";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LogOut, LogIn, Building2 } from "lucide-react";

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
    <header className="sticky top-0 z-40 w-full border-b border-border/50 bg-background/95 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <Badge variant="default" className="h-9 w-9 rounded-lg p-0 text-sm font-bold shadow-md group-hover:shadow-lg group-hover:shadow-primary/25 transition-all duration-200 group-hover:-translate-y-0.5">
            <Building2 className="h-5 w-5" />
          </Badge>
          <div className="flex flex-col">
            <span className="text-sm md:text-base font-bold bg-gradient-to-r from-yellow-500 to-gray-500 bg-clip-text text-transparent">CATERPILLAR</span>
            <span className="text-xs text-muted-foreground">Dealer Portal</span>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <Link 
            href="/dashboard" 
            onClick={guardClick} 
            className={`relative hover:text-foreground transition-all duration-200 ease-in-out ${!isAuthed ? 'opacity-50' : ''}`}
          >
            Dashboard
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-200 group-hover:w-full"></span>
          </Link>
          <Link 
            href="/properties" 
            onClick={guardClick} 
            className={`relative hover:text-foreground transition-all duration-200 ease-in-out ${!isAuthed ? 'opacity-50' : ''}`}
          >
            Equipment
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-200 group-hover:w-full"></span>
          </Link>
          <Link 
            href="/rentals" 
            onClick={guardClick} 
            className={`relative hover:text-foreground transition-all duration-200 ease-in-out ${!isAuthed ? 'opacity-50' : ''}`}
          >
            Rentals
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-200 group-hover:w-full"></span>
          </Link>
          <Link 
            href="/tenants" 
            onClick={guardClick} 
            className={`relative hover:text-foreground transition-all duration-200 ease-in-out ${!isAuthed ? 'opacity-50' : ''}`}
          >
            Customers
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-200 group-hover:w-full"></span>
          </Link>
          <Link 
            href="/forecast" 
            onClick={guardClick} 
            className={`relative hover:text-foreground transition-all duration-200 ease-in-out ${!isAuthed ? 'opacity-50' : ''}`}
          >
            Forecast
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-200 group-hover:w-full"></span>
          </Link>
          <Link 
            href="/insights" 
            onClick={guardClick} 
            className={`relative hover:text-foreground transition-all duration-200 ease-in-out ${!isAuthed ? 'opacity-50' : ''}`}
          >
            Insights
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-200 group-hover:w-full"></span>
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          {user ? (
            <>
              <span className="hidden sm:inline text-xs md:text-sm text-muted-foreground bg-muted/50 px-3 py-1.5 rounded-md border border-border/50">
                {user.email}
              </span>
              <Button variant="outline" size="sm" onClick={handleSignOut} className="inline-flex items-center gap-2 shadow-sm hover:shadow-md">
                <LogOut className="h-3 w-3" />
                Sign out
              </Button>
            </>
          ) : (
            <Button variant="outline" size="sm" asChild className="shadow-sm hover:shadow-md">
              <Link href="/login" className="inline-flex items-center gap-2">
                <LogIn className="h-3 w-3" />
                Dealer Login
              </Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}


