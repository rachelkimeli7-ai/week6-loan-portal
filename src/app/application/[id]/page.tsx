import { loanDb } from '../../lib/db';
import { notFound } from 'next/navigation';
import Link from 'next/link';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ApplicationDetailPage({ params }: PageProps) {
  const { id } = await params;
  const app = loanDb.find((a) => a.id === id);

  if (!app) {
    notFound();
  }

  
  const steps = [
    { title: 'Submitted', description: 'Application logged inside processing array ledger.', checked: true },
    { title: 'Assessment', description: 'Risk analytics reviewing workspace profile matching standards.', checked: true },
    { title: 'Decision Status', description: `Final approval clearance resolution state. Currently: ${app.status}`, checked: app.status !== 'Pending', current: app.status === 'Pending' },
    { title: 'Disbursement', description: 'Capital release matching requested parameters.', checked: app.status === 'Approved', current: app.status === 'Approved' }
  ];

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center border-b pb-4">
        <div>
          <Link href="/dashboard" className="text-xs text-blue-600 hover:underline">← Return back to dashboard</Link>
          <h1 className="text-xl font-bold text-gray-900 mt-1">Application File: {app.id}</h1>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
          app.status === 'Approved' ? 'bg-green-100 text-green-700' :
          app.status === 'Rejected' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
        }`}>{app.status}</span>
      </div>

      <div className="bg-white border rounded-lg p-6 shadow-sm grid grid-cols-2 gap-4 text-sm">
        <div><span className="text-gray-400 block text-xs">Full Name</span><strong className="text-black">{app.fullName}</strong></div>
        <div><span className="text-gray-400 block text-xs">Loan Amount</span><strong className="text-black">${app.loanAmount.toLocaleString()}</strong></div>
        <div><span className="text-gray-400 block text-xs">Loan Purpose</span><strong className="text-black">{app.loanPurpose}</strong></div>
        <div><span className="text-gray-400 block text-xs">Term Settings</span><strong className="text-black">{app.loanTermMonths} Months</strong></div>
      </div>

      <div className="bg-white border rounded-lg p-6 shadow-sm">
        <h3 className="font-bold text-sm text-gray-800 mb-6">Processing Status Timeline</h3>
        <div className="space-y-6 relative before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-100">
          {steps.map((step, idx) => (
            <div key={idx} className="flex gap-4 relative items-start">
              <div className={`w-4 h-4 rounded-full border-2 z-10 mt-0.5 transition ${
                step.checked ? 'bg-green-500 border-green-500' : step.current ? 'bg-amber-500 border-amber-500 animate-pulse' : 'bg-white border-gray-300'
              }`} />
              <div>
                <h4 className={`text-sm font-semibold ${step.checked || step.current ? 'text-gray-900' : 'text-gray-400'}`}>{step.title}</h4>
                <p className="text-xs text-gray-500 mt-0.5">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
