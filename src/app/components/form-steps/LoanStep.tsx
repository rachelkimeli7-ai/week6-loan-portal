'use client';
import { useLoanFormStore } from '../../lib/useLoanFormStore';
import { loanDetailsSchema } from '../../../schemas/loanSchema';
import { submitLoanApplication } from '../../actions/loanActions';
import { useState } from 'react';

export default function LoanStep() {
  const { loanDetails, setLoanDetails, personalDetails, employmentDetails, nextStep, prevStep, resetStore } = useLoanFormStore();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      loanAmount: Number(formData.get('loanAmount')),
      loanPurpose: formData.get('loanPurpose') as any,
      loanTermMonths: Number(formData.get('loanTermMonths')),
    };

    const result = loanDetailsSchema.safeParse(data);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};

      result.error.issues.forEach((err) => {
        if (err.path) {
          fieldErrors[err.path.toString()] = err.message;
        }
      });

      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setLoanDetails(data);
    setLoading(true);
    setServerError('');

    const fullPayload = {
      ...personalDetails,
      ...employmentDetails,
      ...data,
    };

    const response = await submitLoanApplication(fullPayload);
    setLoading(false);

    if (response.success) {
      resetStore(); 
      nextStep();   
    } else {
      setServerError(response.message || 'Failed to submit application.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {serverError && <div className="p-3 bg-red-100 text-red-700 text-sm rounded">{serverError}</div>}
      <div>
        <label className="block text-sm font-medium">Loan Amount ($)</label>
        <input 
          type="number" 
          name="loanAmount" 
          min="1" 
          defaultValue={loanDetails.loanAmount || ''} 
          className="w-full border p-2 rounded mt-1" 
        />
        {errors.loanAmount && <p className="text-red-500 text-xs mt-1">{errors.loanAmount}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium">Loan Purpose</label>
        <select name="loanPurpose" defaultValue={loanDetails.loanPurpose} className="w-full border p-2 rounded mt-1">
          <option value="Debt Consolidation">Debt Consolidation</option>
          <option value="Home Improvement">Home Improvement</option>
          <option value="Vehicle">Vehicle</option>
          <option value="Medical">Medical</option>
          <option value="Other">Other</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium">Term (Months)</label>
        <input 
          type="number" 
          name="loanTermMonths" 
          min="1" 
          defaultValue={loanDetails.loanTermMonths || ''} 
          className="w-full border p-2 rounded mt-1" 
        />
        {errors.loanTermMonths && <p className="text-red-500 text-xs mt-1">{errors.loanTermMonths}</p>}
      </div>
      
      <div className="flex gap-4">
        <button type="button" onClick={prevStep} disabled={loading} className="w-1/2 border p-2 rounded hover:bg-gray-50 disabled:opacity-50">Back</button>
        <button type="submit" disabled={loading} className="w-1/2 bg-green-600 text-white p-2 rounded hover:bg-green-700 disabled:opacity-50">
          {loading ? 'Submitting...' : 'Submit Application'}
        </button>
      </div>
    </form>
  );
}
