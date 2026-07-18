import { loanDb } from '../lib/db';
import Link from 'next/link';

export default async function UserDashboard() {

  const userApplications = loanDb; 

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Welcome Back!</h1>
          <p className="text-sm text-gray-500">Track and manage your running loan requests</p>
        </div>
        <Link href="/" className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700 font-medium">
          New Application Request
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-white border rounded-lg shadow-sm">
          <div className="text-xs font-semibold text-gray-400 uppercase">Total Applications</div>
          <div className="text-2xl font-bold mt-1 text-black">{userApplications.length}</div>
        </div>
        <div className="p-4 bg-white border rounded-lg shadow-sm">
          <div className="text-xs font-semibold text-gray-400 uppercase">Pending Review</div>
          <div className="text-2xl font-bold mt-1 text-amber-600">
            {userApplications.filter(a => a.status === 'Pending').length}
          </div>
        </div>
        <div className="p-4 bg-white border rounded-lg shadow-sm">
          <div className="text-xs font-semibold text-gray-400 uppercase">Approved Facilities</div>
          <div className="text-2xl font-bold mt-1 text-green-600">
            {userApplications.filter(a => a.status === 'Approved').length}
          </div>
        </div>
      </div>

      <div className="bg-white border rounded-lg shadow-sm p-6">
        <h2 className="text-lg font-bold mb-4 text-gray-800">Your Active Applications</h2>
        {userApplications.length === 0 ? (
          <div className="text-center py-8 text-gray-400 text-sm">You haven't requested any loans yet.</div>
        ) : (
          <div className="divide-y divide-gray-100">
            {userApplications.map((app) => (
              <div key={app.id} className="flex justify-between items-center py-4 first:pt-0 last:pb-0">
                <div>
                  <div className="font-semibold text-blue-600 font-mono text-sm">{app.id}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{app.loanPurpose} • ${app.loanAmount.toLocaleString()}</div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                    app.status === 'Approved' ? 'bg-green-100 text-green-700' :
                    app.status === 'Rejected' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                  }`}>
                    {app.status}
                  </span>
                  <Link href={`/applications/${app.id}`} className="text-sm text-gray-600 hover:text-blue-600 hover:underline">
                    View Details →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
