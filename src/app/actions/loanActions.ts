'use server';
import { completeLoanSchema } from '../../schemas/loanSchema';
import { loanDb, LoanApplication } from '../lib/db';
import { revalidatePath } from 'next/cache';

export type ActionResponse = {
  success: boolean;
  errors?: Record<string, string[]>;
  message?: string;
};

export async function submitLoanApplication(payload: unknown): Promise<ActionResponse> {
  const result = completeLoanSchema.safeParse(payload);
  
  if (!result.success) {
    return {
      success: false,
      errors: result.error.flatten().fieldErrors as Record<string, string[]>,
      message: "Server side validation failed.",
    };
  }

  try {
    const newApplication: LoanApplication = {
      id: `APP-${Math.floor(1000 + Math.random() * 9000)}`,
      ...result.data,
      status: 'Pending',
      createdAt: new Date().toISOString()
    };

    loanDb.unshift(newApplication); 
    revalidatePath('/admin'); 
    
    return { 
      success: true, 
      message: `Your loan application ${newApplication.id} was successfully submitted!` 
    };
  } catch (error) {
    return { success: false, message: "An internal server error occurred." };
  }
}

export async function updateApplicationStatus(id: string, newStatus: 'Approved' | 'Rejected') {
  const app = loanDb.find(a => a.id === id);
  if (app) {
    app.status = newStatus;
  }
  revalidatePath('/admin');
}
