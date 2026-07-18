import { loanDb } from '../lib/db';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function AdminApplicationsDashboard() {
  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Admin Back-Office Operations</h1>
        <span className="bg-gray-100 text-gray-700 text-xs px-2.5 py-1 rounded font-semibold">
          Total Backlog: {loanDb.length} Applications
        </span>
      </div>

      <div className="bg-white border rounded-lg shadow-sm overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-50 text-gray-600 font-medium text-left">
            <tr>
              <th className="p-4">App ID</th>
              <th className="p-4">Applicant</th>
              <th className="p-4">Loan Target</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Operational Review</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 text-gray-700">
            {loanDb.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-8 text-center text-gray-400">No applications on current memory ledger.</td>
              </tr>
            ) : (
              loanDb.map((app) => (
                <tr key={app.id} className="hover:bg-gray-50">
                  <td className="p-4 font-mono font-bold text-blue-600">{app.id}</td>
                  <td className="p-4">
                    <div className="font-semibold text-black">{app.fullName}</div>
                    <div className="text-xs text-gray-400">{app.email}</div>
                  </td>
                  <td className="p-4 font-medium text-black">${app.loanAmount.toLocaleString()} <span className="text-xs text-gray-400 font-normal">({app.loanPurpose})</span></td>
                  <td className="p-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                      app.status === 'Approved' ? 'bg-green-100 text-green-700' :
                      app.status === 'Rejected' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                    }`}>{app.status}</span>
                  </td>
                  <td className="p-4 text-right">
                    <Link href={`/admin/review?id=${app.id}`} className="inline-block bg-gray-900 text-white px-3 py-1.5 rounded text-xs font-medium hover:bg-gray-800 transition">
                      Review File
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
