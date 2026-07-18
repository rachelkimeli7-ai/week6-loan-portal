'use client';

import { useLoanStore } from '@/app/store/loanStore';

export default function SuccessStep() {
  
  const { resetStore, setStep } = useLoanStore(); 

  const handleRestart = () => {
    resetStore(); 
    setStep(1);   
  };

  return (
    <div className="text-center space-y-4 py-6">
      <div className="text-4xl text-green-500">✅</div>
      <h2 className="text-xl font-bold text-gray-900">Application Submitted!</h2>
      <p className="text-sm text-gray-500">
        Your application has been logged and is currently pending assessment evaluation.
      </p>
      <button 
        type="button"
        onClick={handleRestart}
        className="mt-4 px-5 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 text-sm shadow-sm transition-colors"
      >
        Apply for Another Loan
      </button>
    </div>
  );
}
