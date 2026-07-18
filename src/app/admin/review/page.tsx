"use client";
import React, { useOptimistic, useState, useTransition } from "react";

interface Application {
  id: string;
  applicant: string;
  amount: number;
  status: "PENDING" | "APPROVED" | "REJECTED";
}

const INITIAL_APPLICATIONS: Application[] = [
  { id: "101", applicant: "Alex Mercer", amount: 25000, status: "PENDING" },
  { id: "102", applicant: "Sarah Connor", amount: 45000, status: "PENDING" },
];

export default function AdminReviewPage() {
  const [applications, setApplications] = useState<Application[]>(INITIAL_APPLICATIONS);
  const [isPending, startTransition] = useTransition();

  const [optimisticApps, setOptimisticApps] = useOptimistic(
    applications,
    (state, update: { id: string; newStatus: "APPROVED" | "REJECTED" }) =>
      state.map((app) =>
        app.id === update.id ? { ...app, status: update.newStatus } : app
      )
  );

  const handleAssessmentAction = async (id: string, decision: "APPROVED" | "REJECTED") => {
    startTransition(async () => {
    
      setOptimisticApps({ id, newStatus: decision });

      await new Promise((resolve) => setTimeout(resolve, 1200));

      setApplications((prev) =>
        prev.map((app) => (app.id === id ? { ...app, status: decision } : app))
      );
    });
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-6 text-blue-400 border-b border-gray-700 pb-2">
          Administrative Operations: Application Review Portal
        </h1>
        
        <div className="space-y-4">
          {optimisticApps.map((app) => (
            <div key={app.id} className="bg-gray-800 p-6 rounded-xl border border-gray-700 flex justify-between items-center">
              <div>
                <h3 className="text-lg font-semibold text-gray-100">{app.applicant}</h3>
                <p className="text-sm text-gray-400">Requested Financing: ${app.amount.toLocaleString()}</p>
                <div className="mt-2">
                  <span className={`px-3 py-1 rounded text-xs font-bold ${
                    app.status === "APPROVED" ? "bg-green-900/60 text-green-300 border border-green-500" :
                    app.status === "REJECTED" ? "bg-red-900/60 text-red-300 border border-red-500" :
                    "bg-yellow-900/60 text-yellow-300 border border-yellow-500"
                  }`}>
                    {app.status}
                  </span>
                </div>
              </div>

              {app.status === "PENDING" && (
                <div className="flex gap-3">
                  <button
                    disabled={isPending}
                    onClick={() => handleAssessmentAction(app.id, "APPROVED")}
                    className="bg-green-600 hover:bg-green-500 text-white font-bold py-2 px-4 rounded text-sm transition-colors disabled:opacity-50"
                  >
                    Approve
                  </button>
                  <button
                    disabled={isPending}
                    onClick={() => handleAssessmentAction(app.id, "REJECTED")}
                    className="bg-red-600 hover:bg-red-500 text-white font-bold py-2 px-4 rounded text-sm transition-colors disabled:opacity-50"
                  >
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
