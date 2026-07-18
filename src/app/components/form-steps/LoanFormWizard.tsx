'use client';
import { useEffect, useState } from 'react';
import { useLoanFormStore } from '../../lib/useLoanFormStore';
import PersonalStep from './PersonalStep';
import EmploymentStep from './EmploymentStep';
import LoanStep from './LoanStep';
import SuccessStep from './SuccessStep';

export default function LoanFormWizard() {
  const { currentStep } = useLoanFormStore();
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  if (!hydrated) {
    return <div className="text-center text-sm text-gray-500">Loading your progress wizard...</div>;
  }

  const progressPercent = ((currentStep - 1) / 2) * 100; 

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow border border-gray-100">
      
      {currentStep < 4 && (
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2 text-xs font-semibold text-gray-500">
            <span>Step {currentStep} of 3</span>
            <span>{Math.round(progressPercent)}% Complete</span>
          </div>
          <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-blue-600 h-full transition-all duration-300 ease-out" 
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      )}
      {currentStep === 1 && <PersonalStep />}
      {currentStep === 2 && <EmploymentStep />}
      {currentStep === 3 && <LoanStep />}
      {currentStep === 4 && <SuccessStep />}
    </div>
  );
}
