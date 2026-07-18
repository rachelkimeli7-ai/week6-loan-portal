import { create } from "zustand";

interface PersonalDetails {
  fullName: string;
  email: string;
  phone: string;
}

interface EmploymentDetails {
  employerName: string;
  monthlyIncome: number;
}

interface LoanDetails {
  amount: number;
  term: number;
  purpose?: string;
}

interface LoanStore {
  step: number;
  personal: PersonalDetails;
  employment: EmploymentDetails;
  loan: LoanDetails;
  setStep: (step: number) => void;
  updatePersonal: (data: Partial<PersonalDetails>) => void;
  updateEmployment: (data: Partial<EmploymentDetails>) => void;
  updateLoan: (data: Partial<LoanDetails>) => void;
  resetStore: () => void;
}

const initialValues = {
  personal: { fullName: "", email: "", phone: "" },
  employment: { employerName: "", monthlyIncome: 0 },
  loan: { amount: 0, term: 0, purpose: "Other" },
};

export const useLoanStore = create<LoanStore>((set) => ({
  step: 1,
  ...initialValues,
  setStep: (step) => set({ step }),
  updatePersonal: (data) => set((state) => ({ personal: { ...state.personal, ...data } })),
  updateEmployment: (data) => set((state) => ({ employment: { ...state.employment, ...data } })),
  updateLoan: (data) => set((state) => ({ loan: { ...state.loan, ...data } })),
  resetStore: () => set({ step: 1, ...initialValues }),
}));
