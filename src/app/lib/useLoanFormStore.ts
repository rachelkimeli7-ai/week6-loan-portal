import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface PersonalDetails {
  fullName: string;
  email: string;
  phone: string;
}

interface EmploymentDetails {
  employmentStatus: 'Employed' | 'Self-Employed' | 'Unemployed' | 'Student';
  employerName?: string;
  monthlyIncome: number;
  yearsAtCurrentJob: number;
}

interface LoanDetails {
  loanAmount: number;
  loanPurpose: 'Home Improvement' | 'Debt Consolidation' | 'Vehicle' | 'Medical' | 'Other';
  loanTermMonths: number;
}

interface LoanFormState {
  currentStep: number;
  personalDetails: PersonalDetails;
  employmentDetails: EmploymentDetails;
  loanDetails: LoanDetails;
  
  setPersonalDetails: (data: PersonalDetails) => void;
  setEmploymentDetails: (data: EmploymentDetails) => void;
  setLoanDetails: (data: LoanDetails) => void;
  
  nextStep: () => void;
  prevStep: () => void;
  resetStore: () => void;
}

const initialPersonal: PersonalDetails = { fullName: '', email: '', phone: ''};
const initialEmployment: EmploymentDetails = { employmentStatus: 'Unemployed', employerName: '', monthlyIncome: 0, yearsAtCurrentJob: 0 };
const initialLoan: LoanDetails = { loanAmount: 1000, loanPurpose: 'Other', loanTermMonths: 12 };

export const useLoanFormStore = create<LoanFormState>()(
  persist(
    (set) => ({
      currentStep: 1,
      personalDetails: initialPersonal,
      employmentDetails: initialEmployment,
      loanDetails: initialLoan,

      setPersonalDetails: (data) => set({ personalDetails: data }),
      setEmploymentDetails: (data) => set({ employmentDetails: data }),
      setLoanDetails: (data) => set({ loanDetails: data }),
      
      nextStep: () => set((state) => ({ currentStep: Math.min(state.currentStep + 1, 4) })),
      prevStep: () => set((state) => ({ currentStep: Math.max(state.currentStep - 1, 1) })),
      
      resetStore: () => set({
        currentStep: 1,
        personalDetails: initialPersonal,
        employmentDetails: initialEmployment,
        loanDetails: initialLoan
      }),
    }),
    {
      name: 'loan-wizard-storage', 
      storage: createJSONStorage(() => localStorage),
    }
  )
);
