'use client';
import { useLoanFormStore } from '../../lib/useLoanFormStore';
import { employmentDetailsSchema } from '../../../schemas/loanSchema';
import { useState } from 'react';

export default function EmploymentStep() {
  const { employmentDetails, setEmploymentDetails, nextStep, prevStep } = useLoanFormStore();
  const [status, setStatus] = useState(employmentDetails.employmentStatus);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      employmentStatus: formData.get('employmentStatus') as any,
      employerName: formData.get('employerName') as string,
      monthlyIncome: Number(formData.get('monthlyIncome')),
      yearsAtCurrentJob: Number(formData.get('yearsAtCurrentJob')),
    };

    const result = employmentDetailsSchema.safeParse(data);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};

      result.error.issues.forEach((err) => {
        if (err.path[0]) {
          fieldErrors[err.path[0].toString()] = err.message;
        }
      });

      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setEmploymentDetails(data);
    nextStep();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium">Employment Status</label>
        <select 
          name="employmentStatus" 
          defaultValue={status} 
          onChange={(e) => setStatus(e.target.value as any)}
          className="w-full border p-2 rounded mt-1"
        >
          <option value="Unemployed">Unemployed</option>
          <option value="Employed">Employed</option>
          <option value="Self-Employed">Self-Employed</option>
          <option value="Student">Student</option>
        </select>
      </div>

      {status === 'Employed' && (
        <div>
          <label className="block text-sm font-medium">Employer Name</label>
          <input name="employerName" defaultValue={employmentDetails.employerName} className="w-full border p-2 rounded mt-1" />
          {errors.employerName && <p className="text-red-500 text-xs mt-1">{errors.employerName}</p>}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium">Monthly Income ($)</label>
        <input type="number" name="monthlyIncome" defaultValue={employmentDetails.monthlyIncome || ''} className="w-full border p-2 rounded mt-1" />
        {errors.monthlyIncome && <p className="text-red-500 text-xs mt-1">{errors.monthlyIncome}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium">Years at Current Job</label>
        <input type="number" name="yearsAtCurrentJob" defaultValue={employmentDetails.yearsAtCurrentJob || ''} className="w-full border p-2 rounded mt-1" />
        {errors.yearsAtCurrentJob && <p className="text-red-500 text-xs mt-1">{errors.yearsAtCurrentJob}</p>}
      </div>
      
      <div className="flex gap-4">
        <button type="button" onClick={prevStep} className="w-1/2 border p-2 rounded hover:bg-gray-50">Back</button>
        <button type="submit" className="w-1/2 bg-blue-600 text-white p-2 rounded hover:bg-blue-700">Next Step</button>
      </div>
    </form>
  );
}
