"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";  
import { useAuth } from "@/contexts/AuthContext";
import ProtectedRoute from "@/Components/ProtectedRoute";

export default function DashboardLayout({ children }) {
  const { user } = useAuth();
  const pathname = usePathname();

  const items = [{ href: "/dashboard", label: "Overview", icon: "📊" }];

  if (user?.role === "student") {
    items.push({
      href: "/dashboard/enrollments",
      label: "My Enrollments",
      icon: "🎓",
    });
  }
  if (user?.role === "instructor") {
    items.push({
      href: "/dashboard/instructor",
      label: "My Courses",
      icon: "📚",
    });
  }
  if (user?.role === "admin") {
    items.push({ href: "/dashboard/admin/users", label: "Users", icon: "👥" });
    items.push({
      href: "/dashboard/admin/payments",
      label: "Payments",
      icon: "💳",
    });
  }

  const isActive = (href) =>
    href === "/dashboard"
      ? pathname === "/dashboard"
      : pathname.startsWith(href);

  return (
    <ProtectedRoute>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-slate-200 p-4 sticky top-24">
              <div className="flex items-center gap-3 pb-4 mb-3 border-b border-slate-200">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white font-bold flex items-center justify-center">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-900 truncate">
                    {user?.name}
                  </p>
                  <p className="text-xs text-slate-500 capitalize">
                    {user?.role}
                  </p>
                </div>
              </div>
              <nav className="space-y-1">
                {items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition ${
                      isActive(item.href)
                        ? "bg-indigo-50 text-indigo-700"
                        : "text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    <span>{item.icon}</span>
                    <span>{item.label}</span>
                  </Link>
                ))}
              </nav>
            </div>
          </aside>

          {/* Main */}
          <div className="lg:col-span-3">{children}</div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
