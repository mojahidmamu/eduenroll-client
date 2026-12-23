"use client";
import ProtectedRoute from "@/Components/ProtectedRoute";

 

export default function AdminUsersPage() {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h1 className="text-xl font-bold text-slate-900">Users</h1>
        <p className="text-sm text-slate-500 mt-1">
          View all users, change roles, and block accounts.
        </p>
        <div className="mt-6 text-sm text-slate-500">
          The users table will appear here next.
        </div>
      </div>
    </ProtectedRoute>
  );
}