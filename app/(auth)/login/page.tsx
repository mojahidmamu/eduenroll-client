"use client";
import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { loginUser, loginWithGoogle } from "@/services/auth.service";
// import GoogleLoginButton from "@/Components/GoogleLoginButton";

function LoginForm() {
  const { login } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/dashboard";

  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false); 
const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState("");
  const [errorKey, setErrorKey] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      await loginUser(form.email, form.password);

      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      console.error("Login error:", err);

      setError(
        err instanceof Error ? err.message : "Login failed. Please try again.",
      );

      setErrorKey((k) => k + 1);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError("");
    setLoading(true);

    try {
      await loginWithGoogle();

      router.push("/dashboard");
      router.refresh();
    } catch (error) {
      console.error("Google login failed:", error);

      setError(error instanceof Error ? error.message : "Google login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] grid lg:grid-cols-2 bg-white">
      {/*   LEFT: BRAND PANEL   */}
      <div className="hidden lg:flex relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">
        {/* Animated gradient blobs */}
        <div className="absolute top-0 -left-20 w-96 h-96 bg-pink-400/40 rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
        <div className="absolute top-40 -right-20 w-96 h-96 bg-yellow-300/30 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute -bottom-20 left-1/3 w-96 h-96 bg-blue-400/40 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000" />

        {/* Subtle grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:4rem_4rem]" />

        <div className="relative z-10 flex flex-col justify-between p-12 text-white w-full">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 w-fit group">
            <span className="text-xl font-bold">
              Edu<span className="text-white/80">Enroll</span>
            </span>
          </Link>

          {/* Headline */}
          <div
            className="animate-fade-in-up"
            style={{ animationDelay: "100ms" }}
          >
            <h2 className="text-4xl xl:text-5xl font-black leading-tight mb-4">
              Continue your
              <br />
              learning journey
            </h2>
            <p className="text-indigo-100 text-lg max-w-md">
              Sign in to access your courses, track progress, and pick up right
              where you left off.
            </p>
          </div>

          {/* Feature list */}
          <div className="space-y-4">
            {[
              {
                icon: "🎓",
                title: "Expert-led courses",
                desc: "Learn from industry professionals",
              },
              {
                icon: "📊",
                title: "Track your progress",
                desc: "Personal dashboard for every student",
              },
              {
                icon: "⚡",
                title: "Learn at your pace",
                desc: "Lifetime access to enrolled courses",
              },
            ].map((f, i) => (
              <div
                key={f.title}
                className="flex items-start gap-3 animate-fade-in-up"
                style={{ animationDelay: `${200 + i * 100}ms` }}
              >
                <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-lg flex-shrink-0">
                  {f.icon}
                </div>
                <div>
                  <p className="font-semibold">{f.title}</p>
                  <p className="text-sm text-indigo-100">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="text-xs text-indigo-200">
            © {new Date().getFullYear()} EduEnroll. All rights reserved.
          </p>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex items-center justify-center p-6 sm:p-12 bg-gradient-to-br from-slate-50 to-white relative overflow-hidden">
        {/* Soft background blobs */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-indigo-200/40 rounded-full filter blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-200/40 rounded-full filter blur-3xl" />

        <div className="relative w-full max-w-md">
          {/* Mobile logo */}
          <Link
            href="/"
            className="lg:hidden flex items-center gap-2 mb-8 w-fit"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center shadow-md">
              <span className="text-white font-black text-lg">E</span>
            </div>
            <span className="text-xl font-bold text-slate-900">
              Edu<span className="text-indigo-600">Enroll</span>
            </span>
          </Link>

          {/* Heading */}
          <div className="animate-fade-in-up">
            {/* Eyebrow badge */}
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
              Sign in to your account
            </span>

            <h1 className="text-4xl font-black tracking-tight leading-tight">
              <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
                Welcome back
              </span>
              <span className="text-slate-900"> 👋</span>
            </h1>

            <p className="text-sm text-slate-600 mt-2.5">
              Enter your credentials to access your dashboard.
            </p>
          </div>

          {/* Error message */}
          {error && (
            <div
              key={errorKey}
              className="mt-6 animate-error-in bg-red-50 text-red-700 text-sm p-3.5 rounded-xl border border-red-200 flex items-start gap-3 shadow-sm"
            >
              <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg
                  className="w-3.5 h-3.5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <span className="font-medium leading-snug">{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            {/* Email */}
            <div
              className="animate-fade-in-up"
              style={{ animationDelay: "100ms" }}
            >
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Email address
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-600 transition-colors">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.8}
                      d="M3 8l9 6 9-6M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="Enter your email"
                  className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 bg-white text-slate-900 placeholder:text-slate-500 placeholder:font-normal focus:ring-4 focus:ring-indigo-500/15 focus:border-indigo-500 outline-none transition-all hover:border-slate-300 shadow-sm"
                />
              </div>
            </div>

            {/* Password */}
            <div
              className="animate-fade-in-up"
              style={{ animationDelay: "200ms" }}
            >
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Password
                </label>
                <Link
                  href="#"
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-600 transition-colors">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.8}
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  placeholder="Enter your password"
                  className="w-full pl-11 pr-11 py-3 rounded-2xl border border-slate-200 bg-white text-slate-900 placeholder:text-slate-500 placeholder:font-normal focus:ring-4 focus:ring-indigo-500/15 focus:border-indigo-500 outline-none transition-all hover:border-slate-300 shadow-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-700 transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.8}
                        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                      />
                    </svg>
                  ) : (
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.8}
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.8}
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-2xl text-white font-bold tracking-wide bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 hover:opacity-95 transition-all disabled:opacity-60 shadow-lg shadow-indigo-500/40 hover:shadow-xl hover:shadow-indigo-500/50 active:scale-[0.98] animate-fade-in-up flex items-center justify-center gap-2 group"
              style={{ animationDelay: "300ms" }}
            >
              {loading ? (
                <>
                  <svg
                    className="animate-spin w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                    />
                  </svg>
                  Signing in...
                </>
              ) : (
                <>
                  Login
                  <svg
                    className="w-4 h-4 transition-transform group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </>
              )}
            </button>

            {/* Secure micro-copy */}
            <div
              className="flex items-center justify-center gap-1.5 text-xs text-slate-500 animate-fade-in-up"
              style={{ animationDelay: "400ms" }}
            >
              <svg
                className="w-3.5 h-3.5 text-emerald-500"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z"
                  clipRule="evenodd"
                />
              </svg>
              Secure encrypted connection
            </div>
          </form>

          {/* Divider */}
          <div
            className="my-6 flex items-center gap-3 animate-fade-in-up"
            style={{ animationDelay: "400ms" }}
          >
            <div className="flex-1 h-px bg-slate-200" />
            <span className="text-xs text-slate-500 font-medium uppercase tracking-wider">
              or continue with
            </span>
            <div className="flex-1 h-px bg-slate-200" />
          </div>

          {/* Google login */}
          <div
            className="animate-fade-in-up"
            style={{ animationDelay: "500ms" }}
          >
            <button
  type="button"
  onClick={handleGoogleLogin}
  disabled={loading}
  className="
    group relative w-full
    flex items-center justify-center gap-3
    px-5 py-3.5
    bg-white
    border border-slate-200
    rounded-xl
    text-slate-700
    font-semibold text-sm
    shadow-sm
    hover:bg-slate-50
    hover:border-indigo-300
    hover:shadow-md
    hover:-translate-y-0.5
    active:translate-y-0
    transition-all duration-300 ease-out
    disabled:opacity-60
    disabled:cursor-not-allowed
    disabled:hover:translate-y-0
  "
>
  {loading ? (
    <>
      <span className="w-5 h-5 border-2 border-slate-300 border-t-indigo-600 rounded-full animate-spin" />
      <span>Signing in...</span>
    </>
  ) : (
    <>
      {/* Google Logo */}
      <svg
        className="w-5 h-5 shrink-0"
        viewBox="0 0 48 48"
        aria-hidden="true"
      >
        <path
          fill="#EA4335"
          d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
        />
        <path
          fill="#4285F4"
          d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.75 7.18l7.27 5.64c4.24-3.91 7.52-9.62 7.52-17.29z"
        />
        <path
          fill="#FBBC05"
          d="M10.54 28.59A14.4 14.4 0 0 1 9.5 24c0-1.59.27-3.12.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.86.93 7.49 2.56 10.78l7.98-6.19z"
        />
        <path
          fill="#34A853"
          d="M24 48c6.47 0 11.9-2.13 15.86-5.82l-7.27-5.64c-2.02 1.36-4.61 2.16-8.59 2.16-6.26 0-11.57-4.22-13.46-9.9l-7.98 6.19C6.51 43.62 14.62 48 24 48z"
        />
      </svg>

      <span>Continue with Google</span>
      <span className="absolute right-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
        →
      </span>
    </>
  )}
</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
          <div className="animate-spin rounded-full h-10 w-10 border-4 border-indigo-200 border-t-indigo-600" />
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
