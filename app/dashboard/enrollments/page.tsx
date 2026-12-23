"use client";
import ProtectedRoute from "@/Components/ProtectedRoute";

export default function EnrollmentsPage() {
  return (
    <ProtectedRoute allowedRoles={["student"]}>
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h1 className="text-xl font-bold text-slate-900">My Enrollments</h1>
        <p className="text-sm text-slate-500 mt-1">
          Your enrolled courses and payment status will appear here.
        </p>
        <div className="mt-6 text-sm text-slate-500">
          No enrollments yet. Browse courses to get started.
        </div>
      </div>
    </ProtectedRoute>
  );
}