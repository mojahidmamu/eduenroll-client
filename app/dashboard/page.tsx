"use client";
import { useAuth } from "@/contexts/AuthContext";

 

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-6 text-white">
        <h1 className="text-2xl font-bold">
          Welcome back, {user?.name?.split(" ")[0]} 👋
        </h1>
        <p className="mt-1 text-indigo-100">
          You are logged in as{" "}
          <span className="font-semibold capitalize">{user?.role}</span>
        </p>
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
    <div
      className={`rounded-2xl border p-5 ${accents[accent] || accents.slate}`}
    >
      <p className="text-xs uppercase tracking-wide opacity-70 font-medium">
        {label}
      </p>
      <p
        className={`mt-2 font-semibold capitalize ${small ? "text-sm break-all" : "text-2xl"}`}
      >
        {value}
      </p>
    </div>
  );
}
