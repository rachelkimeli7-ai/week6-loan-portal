import { z } from 'zod';

export const personalDetailsSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
   email: z.string().regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
});

export const employmentDetailsSchema = z.object({
  employerName: z.string().min(2, "Employer name is required"),
  monthlyIncome: z.number().positive("Monthly income must be greater than 0"),
  employmentStatus: z.string().optional(),
  yearsAtCurrentJob: z.number().min(0).optional(),
});

export const loanDetailsSchema = z.object({
  loanAmount: z.number().positive("Loan amount must be a positive number greater than 0"),
  loanPurpose: z.string().min(1, "Please select a loan purpose"),
  loanTermMonths: z.number().int("Term must be a whole number of months").min(1, "Term duration must be at least 1 month"),
});

export const completeLoanSchema = z.object({
  ...personalDetailsSchema.shape,
  ...employmentDetailsSchema.shape,
  ...loanDetailsSchema.shape,
});

export const loanStepOneSchema = personalDetailsSchema;
export const loanStepTwoSchema = employmentDetailsSchema;
export const loanStepThreeSchema = loanDetailsSchema;
