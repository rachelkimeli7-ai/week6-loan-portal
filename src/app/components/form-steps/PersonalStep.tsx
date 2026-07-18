'use client';
import { useLoanFormStore } from '../../lib/useLoanFormStore';
import { personalDetailsSchema } from '../../../schemas/loanSchema';
import { useState } from 'react';

export default function PersonalStep() {
  const { personalDetails, setPersonalDetails, nextStep } = useLoanFormStore();
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      fullName: formData.get('fullName') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      dateOfBirth: formData.get('dateOfBirth') as string,
    };

    const result = personalDetailsSchema.safeParse(data);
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
    setPersonalDetails(data);
    nextStep();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium">Full Name</label>
        <input name="fullName" defaultValue={personalDetails.fullName} className="w-full border p-2 rounded mt-1" />
        {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium">Email Address</label>
        <input type="email" name="email" defaultValue={personalDetails.email} className="w-full border p-2 rounded mt-1" />
        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium">Phone Number</label>
        <input name="phone" defaultValue={personalDetails.phone} className="w-full border p-2 rounded mt-1" />
        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
      </div>
      <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">Next Step</button>
    </form>
  );
}
