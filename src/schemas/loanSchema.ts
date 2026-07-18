import { z } from 'zod';

// Step 1 Schema: Personal Details
export const personalDetailsSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
   email: z.string().regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
});

// Step 2 Schema: Employment Details
export const employmentDetailsSchema = z.object({
  employerName: z.string().min(2, "Employer name is required"),
  monthlyIncome: z.number().positive("Monthly income must be greater than 0"),
  employmentStatus: z.string().optional(),
  yearsAtCurrentJob: z.number().min(0).optional(), 
});

// Step 3 Schema: Loan Details
export const loanDetailsSchema = z.object({
  loanAmount: z.number().positive("Loan amount must be a positive number greater than 0"),
  loanPurpose: z.string().min(1, "Please select a loan purpose"),
  loanTermMonths: z.number().int("Term must be a whole number of months").min(1, "Term duration must be at least 1 month"),
});

// Combined Schema for final submission validation
export const completeLoanSchema = z.object({
  ...personalDetailsSchema.shape,
  ...employmentDetailsSchema.shape,
  ...loanDetailsSchema.shape,
});

// Backward compatibility aliases
export const loanStepOneSchema = personalDetailsSchema;
export const loanStepTwoSchema = employmentDetailsSchema;
export const loanStepThreeSchema = loanDetailsSchema;
