import { completeLoanSchema } from '../../schemas/loanSchema';

import { z } from 'zod';

export type LoanApplication = z.infer<typeof completeLoanSchema> & {
  id: string;
  status: 'Pending' | 'Approved' | 'Rejected' | 'Disbursed';
  createdAt: string;
};

const globalForDb = global as unknown as { loanDb: LoanApplication[] };

const mockData: LoanApplication = {
  id: "APP-001",
  fullName: "Precious Joy",
  email: "preciousjoy@example.com",
  phone: "0712345678",
  employmentStatus: "Employed",
  employerName: "Faulu Corp",
  monthlyIncome: 5000,
  yearsAtCurrentJob: 3,
  loanAmount: 15000,
  loanPurpose: "Other",
  loanTermMonths: 24,
  status: 'Pending',
  createdAt: new Date().toISOString()
};


if (!globalForDb.loanDb) {
  globalForDb.loanDb = [mockData];
}

export const loanDb = globalForDb.loanDb;
