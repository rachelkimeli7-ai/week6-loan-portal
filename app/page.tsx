"use client";
import React, { useState } from "react";
import { useLoanStore } from "./store/loanStore";
import { loanStepOneSchema, loanStepTwoSchema, loanStepThreeSchema } from "./schemas/loanSchema";
import { submitLoanApplication } from "./actions/loanActions";
import SuccessStep from "../src/app/components/form-steps/SuccessStep";

const STEPS = [
  { id: 1, name: "Personal" },
  { id: 2, name: "Employment" },
  { id: 3, name: "Loan Details" },
  { id: 4, name: "Review" },
];

export default function LoanFormPage() {
  const { step, setStep, personal, employment, loan, updatePersonal, updateEmployment, updateLoan } = useLoanStore();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const blockNegative = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (["-", "e", "+"].includes(e.key)) e.preventDefault();
  };

  const handleNext = () => {
    setErrorMsg(null);
    const res = step === 1 ? loanStepOneSchema.safeParse(personal) :
                step === 2 ? loanStepTwoSchema.safeParse(employment) :
                loanStepThreeSchema.safeParse({ loanAmount: Number(loan.amount), loanTermMonths: Number(loan.term), loanPurpose: "Other" });
    if (!res.success) return setErrorMsg(res.error.issues[0].message);
    setStep(step + 1);
  };

  const handleSubmit = async () => {
    setErrorMsg(null);
    const res = await submitLoanApplication({ ...personal, ...employment, loanAmount: Number(loan.amount), loanTermMonths: Number(loan.term), loanPurpose: "Other" });
    if (!res.success) setErrorMsg(res.message || "Submission failed.");
    else setStep(5);
  };

  return (
    <div className="flex min-h-screen bg-sky-50 text-gray-900 p-8 justify-center items-center">
      <div className="max-w-xl w-full space-y-6">
        <div className="bg-white p-3 rounded-xl border border-gray-200 grid grid-cols-4 gap-2 text-center shadow-sm">
          {STEPS.map((s) => (
            <div key={s.id} className={`p-2 rounded-lg text-xs font-semibold ${step === s.id ? "bg-blue-600 text-white shadow-sm" : step > s.id ? "bg-green-100 text-green-800 border border-green-200" : "text-gray-500 bg-gray-50"}`}>
              <span className="block font-bold text-sm">{s.id}</span>
              <span>{s.name}</span>
            </div>
          ))}
        </div>
        
        <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
          <h1 className="text-2xl font-bold mb-6 border-b pb-2 text-gray-900">Loan Portal Form</h1>
          {errorMsg && step < 5 && <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded">{errorMsg}</div>}

          {step === 1 && <div className="space-y-4">
            {["fullName", "email", "phone"].map((field) => (
              <div key={field}>
                <label className="block text-sm font-medium mb-1 text-gray-700 capitalize">{field.replace("fullName", "Full Name")}</label>
                <input type={field === "email" ? "email" : "text"} className="w-full bg-gray-50 border border-gray-300 rounded p-2 text-gray-900 outline-none" value={(personal as any)[field] || ""} onChange={(e) => updatePersonal({ [field]: e.target.value })} />
              </div>
            ))}
          </div>}

          {step === 2 && <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700">Employer Name</label>
              <input type="text" className="w-full bg-gray-50 border border-gray-300 rounded p-2 text-gray-900 outline-none" value={employment.employerName || ""} onChange={(e) => updateEmployment({ employerName: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700">Monthly Income ($)</label>
              <input type="number" min="1" onKeyDown={blockNegative} className="w-full bg-gray-50 border border-gray-300 rounded p-2 text-gray-900 outline-none" value={employment.monthlyIncome || ""} onChange={(e) => updateEmployment({ monthlyIncome: Number(e.target.value) })} />
            </div>
          </div>}

          {step === 3 && <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700">Loan Amount ($)</label>
              <input type="number" min="1" onKeyDown={blockNegative} className="w-full bg-gray-50 border border-gray-300 rounded p-2 text-gray-900 outline-none" value={loan.amount || ""} onChange={(e) => updateLoan({ amount: Number(e.target.value) })} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700">Term Duration (Months)</label>
              <input type="number" min="1" onKeyDown={blockNegative} className="w-full bg-gray-50 border border-gray-300 rounded p-2 text-gray-900 outline-none" value={loan.term || ""} onChange={(e) => updateLoan({ term: Number(e.target.value) })} />
            </div>
          </div>}

          {step === 4 && <div className="space-y-3 bg-gray-50 p-5 rounded-xl border border-gray-200 text-sm text-gray-700">
            <h3 className="font-bold text-blue-600 border-b pb-1.5 mb-2">Please Review Your Application</h3>
            <p><span className="inline-block w-24 text-gray-500 font-semibold">Name:</span> {personal.fullName}</p>
            <p><span className="inline-block w-24 text-gray-500 font-semibold">Email:</span> {personal.email}</p>
            <p><span className="inline-block w-24 text-gray-500 font-semibold">Phone:</span> {personal.phone}</p>
            <p><span className="inline-block w-24 text-gray-500 font-semibold">Employer:</span> {employment.employerName}</p>
            <p><span className="inline-block w-24 text-gray-500 font-semibold">Income:</span> ${employment.monthlyIncome?.toLocaleString()}/mo</p>
            <p><span className="inline-block w-24 text-gray-500 font-semibold">Request:</span> ${loan.amount?.toLocaleString()} over {loan.term} months</p>
          </div>}

          {step === 5 && <SuccessStep />}

          {step < 5 && <div className="mt-8 flex justify-between">
            {step > 1 && <button type="button" onClick={() => setStep(step - 1)} className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold px-5 py-2 rounded-lg border border-gray-300 transition-colors">Back</button>}
            <div className="flex-1" />
            <button type="button" onClick={step < 4 ? handleNext : handleSubmit} className={`text-white font-semibold px-5 py-2 rounded-lg transition-colors shadow-sm ${step < 4 ? "bg-blue-600 hover:bg-blue-700" : "bg-green-600 hover:bg-green-700"}`}>{step < 4 ? "Next" : "Submit Application"}</button>
          </div>}
        </div>
      </div>
    </div>
  );
}
