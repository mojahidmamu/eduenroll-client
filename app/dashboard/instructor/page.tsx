"use client";
import ProtectedRoute from "@/Components/ProtectedRoute";

 

export default function InstructorDashboard() {
  return (
    <ProtectedRoute allowedRoles={["instructor"]}>
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h1 className="text-xl font-bold text-slate-900">My Courses</h1>
        <p className="text-sm text-slate-500 mt-1">
          Create and manage your courses here.
        </p>
        <div className="mt-6 text-sm text-slate-500">
          Course CRUD will appear here next.
        </div>
      </div>
    </ProtectedRoute>
  );
}
