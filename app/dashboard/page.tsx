"use client";
import { useAuth } from "@/contexts/AuthContext";
import Link from "next/link"; 

export default function DashboardPage() {
  const { user } = useAuth ();

  const roleInfo = {
    student: {
      title: "Student Dashboard",
      subtitle: "Browse courses and track your enrollments.",
      action: { label: "Browse Courses", href: "/courses" },
    },
    instructor: {
      title: "Instructor Dashboard",
      subtitle: "Manage your courses and see your students.",
      action: { label: "Manage Courses", href: "/dashboard/instructor" },
    },
    admin: {
      title: "Admin Dashboard",
      subtitle: "Monitor users, courses, and payments.",
      action: { label: "View Users", href: "/dashboard/admin/users" },
    },
  };

  const info = roleInfo[user?.role] || roleInfo.student;

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 rounded-2xl p-6 text-white">
        <h1 className="text-2xl font-bold">
          Welcome back, {user?.name?.split(" ")[0]}
        </h1>
        <p className="mt-1 text-indigo-100">{info.title}</p>
        <p className="text-sm text-indigo-100/90 mt-2">{info.subtitle}</p>
        <Link
          href={info.action.href}
          className="inline-block mt-4 px-4 py-2 rounded-lg bg-white text-indigo-700 text-sm font-semibold hover:bg-indigo-50 transition"
        >
          {info.action.label}
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Account Status" value="Active" accent="emerald" />
        <StatCard label="Role" value={user?.role} accent="indigo" />
        <StatCard label="Email" value={user?.email} accent="slate" small />
      </div>
    </div>
  );
}

function StatCard({ label, value, accent, small }) {
  const accents = {
    emerald: "bg-emerald-50 text-emerald-700 border-emerald-200",
    indigo: "bg-indigo-50 text-indigo-700 border-indigo-200",
    slate: "bg-slate-50 text-slate-700 border-slate-200",
  };
  return (
    <div className={`rounded-2xl border p-5 ${accents[accent] || accents.slate}`}>
      <p className="text-xs uppercase tracking-wide opacity-70 font-medium">
        {label}
      </p>
      <p
        className={`mt-2 font-semibold capitalize ${
          small ? "text-sm break-all" : "text-2xl"
        }`}
      >
        {value}
      </p>
    </div>
  );
}