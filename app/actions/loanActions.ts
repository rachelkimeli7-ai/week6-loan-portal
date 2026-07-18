'use server';
import { completeLoanSchema } from '../schemas/loanSchema';

export type ActionResponse = {
  success: boolean;
  errors?: Record<string, string[]>;
  message?: string;
};

export async function submitLoanApplication(payload: unknown): Promise<ActionResponse> {
 
  const result = completeLoanSchema.safeParse(payload);
  
    if (!result.success) {
    const fieldErrors: Record<string, string[]> = {};

    result.error.issues.forEach((issue) => {
      const fieldName = issue.path[0]?.toString();
      if (fieldName) {
        if (!fieldErrors[fieldName]) {
          fieldErrors[fieldName] = [];
        }
        fieldErrors[fieldName].push(issue.message);
      }
    });

    return {
      success: false,
      errors: fieldErrors,
      message: "Server side validation failed.",
    };
  }


  try {
    console.log("Saving validated data to server storage:", result.data);
    
    return { 
      success: true, 
      message: "Your loan application was successfully submitted!" 
    };
  } catch (error) {
    return { 
      success: false, 
      message: "An internal server error occurred." 
    };
  }
}
