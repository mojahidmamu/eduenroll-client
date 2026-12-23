"use client";
import { useAuth } from "@/contexts/AuthContext";
import { useEffect, useRef } from "react"; 

export default function GoogleLoginButton({ onError, onSuccess }) {
  const { loginWithGoogle } = useAuth();
  const btnRef = useRef(null);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    script.onload = () => {
      if (!window.google?.accounts?.id) return;
      window.google.accounts.id.initialize({
        client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
        callback: async (response) => {
          try {
            const user = await loginWithGoogle(response.credential);
            onSuccess?.(user);
          } catch (err) {
            onError?.(err.response?.data?.message || "Google login failed");
          }
        },
      });
      if (btnRef.current) {
        window.google.accounts.id.renderButton(btnRef.current, {
          theme: "outline",
          size: "large",
          width: "100%",
          text: "continue_with",
        });
      }
    };
    document.body.appendChild(script);
    return () => {
      if (script.parentNode) script.parentNode.removeChild(script);
    };
  }, [loginWithGoogle, onError, onSuccess]);

  return <div ref={btnRef} className="w-full flex justify-center" />;
}
