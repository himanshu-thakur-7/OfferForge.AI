"use client";

import { useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useContextStore } from "@/store/contextStore";

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { login, logout, user } = useContextStore();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        // Only update if not already logged in or if user changed
        if (!user.isLoggedIn || user.uid !== firebaseUser.uid) {
          login(
            firebaseUser.uid,
            firebaseUser.email || "",
            firebaseUser.displayName || firebaseUser.email?.split("@")[0] || "User",
            user.plan !== "free" ? user.plan : "free", // preserve plan
            firebaseUser.photoURL || undefined
          );
        }
      } else {
        if (user.isLoggedIn) {
          logout();
        }
      }
    });

    return () => unsubscribe();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <>{children}</>;
}
