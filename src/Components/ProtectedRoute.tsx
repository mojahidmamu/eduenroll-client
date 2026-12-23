"use client";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

export default function ProtectedRoute({ children, allowedRoles }) {
  const { user, loading, syncUser } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    if (loading) return;

    // Fallback: read localStorage synchronously if context is stale
    let effectiveUser = user;
    if (!effectiveUser && typeof window !== "undefined") {
      try {
        const raw = localStorage.getItem("user");
        const token = localStorage.getItem("token");
        if (raw && token) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === "object") {
            effectiveUser = parsed;
            syncUser?.();  
          }
        }
      } catch {
        // ignore parse errors
      }
    }

    if (!effectiveUser) {
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
      return;
    }

    if (allowedRoles && !allowedRoles.includes(effectiveUser.role)) {
      router.replace("/dashboard");
      return;
    }

    setChecked(true);
  }, [user, loading, pathname, router, allowedRoles, syncUser]);

  
  if (loading || !checked) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-4 border-indigo-200 border-t-indigo-600" />
      </div>
    );
  }

  return <>{children}</>;
}
