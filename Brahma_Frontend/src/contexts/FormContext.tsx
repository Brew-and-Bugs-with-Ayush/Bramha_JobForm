import React, { createContext, useContext, useMemo, useReducer } from 'react';

// Constants
export const TOTAL_STEPS = 6;
const REQUIRED_FIELDS: (keyof FormData)[] = [
  'firstName', 'lastName', 'email', 'phone', 'location', 'yearsExperience',
  'softwareExpertise', 'editingStyles', 'availability', 'startDate', 'coverLetter',
];

// Types
export type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  location: string;
  yearsExperience: string;
  softwareExpertise: string[];
  portfolioUrl?: string;
  linkedinUrl?: string;
  editingStyles: string[];
  otherSkills?: string;
  availability: string;
  startDate: string;
  coverLetter: string;
  heardFrom?: string;
};

export type FormState = {
  currentStep: number;
  formData: FormData;
  isSubmitting: boolean;
  isSubmitted: boolean;
  error: string | null;
  submissionTimestamp: string | null;
};

type FormAction =
  | { type: 'UPDATE_FIELD'; field: keyof FormData; value: FormData[keyof FormData] }
  | { type: 'NEXT_STEP' }
  | { type: 'PREV_STEP' }
  | { type: 'RESET_FORM' }
  | { type: 'SET_SUBMITTING'; isSubmitting: boolean }
  | { type: 'SET_SUBMITTED'; isSubmitted: boolean }
  | { type: 'SET_ERROR'; error: string | null }
  | { type: 'SET_TIMESTAMP'; timestamp: string | null };

export type FormContextType = {
  formState: FormState;
  updateFormField: <K extends keyof FormData>(field: K, value: FormData[K]) => void;
  nextStep: () => void;
  prevStep: () => void;
  resetForm: () => void;
  submitForm: () => Promise<void>;
  clearError: () => void;
};

// Initial State
const initialFormState: FormState = {
  currentStep: 1,
  formData: {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    location: '',
    yearsExperience: '',
    softwareExpertise: [],
    portfolioUrl: '',
    linkedinUrl: '',
    editingStyles: [],
    otherSkills: '',
    availability: '',
    startDate: '',
    coverLetter: '',
    heardFrom: '',
  },
  isSubmitting: false,
  isSubmitted: false,
  error: null,
  submissionTimestamp: null,
};

// Reducer
const formReducer = (state: FormState, action: FormAction): FormState => {
  switch (action.type) {
    case 'UPDATE_FIELD':
      return {
        ...state,
        formData: {
          ...state.formData,
          [action.field]: action.value,
        },
      };
    case 'NEXT_STEP':
      return {
        ...state,
        currentStep: Math.min(state.currentStep + 1, TOTAL_STEPS),
      };
    case 'PREV_STEP':
      return {
        ...state,
        currentStep: Math.max(1, state.currentStep - 1),
        error: null,
      };
    case 'RESET_FORM':
      return initialFormState;
    case 'SET_SUBMITTING':
      return { ...state, isSubmitting: action.isSubmitting };
    case 'SET_SUBMITTED':
      return { ...state, isSubmitted: action.isSubmitted };
    case 'SET_ERROR':
      return { ...state, error: action.error };
    case 'SET_TIMESTAMP':
      return { ...state, submissionTimestamp: action.timestamp };
    default:
      return state;
  }
};

// Validation Utility
const validateForm = (formData: FormData): string[] => {
  const errors: string[] = [];
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  for (const field of REQUIRED_FIELDS) {
    const value = formData[field];
    if (field === 'softwareExpertise' || field === 'editingStyles') {
      if (!Array.isArray(value) || value.length === 0) {
        errors.push(`Missing required field: ${field}`);
      }
    } else if (!value || (typeof value === 'string' && value.trim() === '')) {
      errors.push(`Missing required field: ${field}`);
    }
  }

  // Additional validation
  if (formData.email && !emailRegex.test(formData.email)) {
    errors.push('Invalid email format');
  }
  if (formData.portfolioUrl) {
    try {
      new URL(formData.portfolioUrl);
    } catch {
      errors.push('Invalid portfolio URL');
    }
  }
  if (formData.linkedinUrl) {
    try {
      new URL(formData.linkedinUrl);
    } catch {
      errors.push('Invalid LinkedIn URL');
    }
  }
  if (formData.coverLetter) {
    const trimmedCoverLetter = formData.coverLetter.trim();
    if (trimmedCoverLetter.length < 100) {
      errors.push('Cover letter must be at least 100 characters');
    } else if (trimmedCoverLetter.length > 1000) {
      errors.push('Cover letter must be 1000 characters or less');
    }
  }

  return errors;
};

// Context
const FormContext = createContext<FormContextType | undefined>(undefined);

// Provider
export const FormProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(formReducer, initialFormState);

  const updateFormField = <K extends keyof FormData>(field: K, value: FormData[K]) => {
    dispatch({ type: 'UPDATE_FIELD', field, value });
  };

  const nextStep = () => {
    dispatch({ type: 'NEXT_STEP' });
  };

  const prevStep = () => {
    dispatch({ type: 'PREV_STEP' });
  };

  const resetForm = () => {
    dispatch({ type: 'RESET_FORM' });
  };

  const clearError = () => {
    dispatch({ type: 'SET_ERROR', error: null });
  };

  const submitForm = async () => {
    dispatch({ type: 'SET_SUBMITTING', isSubmitting: true });
    dispatch({ type: 'SET_ERROR', error: null });

    try {
      // Validate form data
      const errors = validateForm(state.formData);
      if (errors.length > 0) {
        throw new Error(errors.join('; '));
      }

      // Get API URL from environment variable
      const apiBaseUrl = import.meta.env.VITE_REACT_APP_API_BASE_URL;
      
      // Debug logging
      console.log('API Base URL:', apiBaseUrl);
      console.log('Submitting to:', `${apiBaseUrl}/api/v1/form/submit`);
      console.log('Form data:', state.formData);

      // Send form data to backend
      const response = await fetch(
        `${apiBaseUrl}/api/v1/form/submit`,
        {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(state.formData),
        }
      );

      // Log response status
      console.log('Response status:', response.status);
      console.log('Response ok:', response.ok);

      if (!response.ok) {
        // Try to get error details from backend
        let errorMessage = `Server error: ${response.status}`;
        try {
          const errorData = await response.json();
          errorMessage = errorData?.message || errorData?.error || errorMessage;
        } catch (parseError) {
          // If response is not JSON, try to get text
          try {
            const errorText = await response.text();
            if (errorText) {
              errorMessage = errorText;
            }
          } catch {
            // Use default error message
          }
        }
        throw new Error(errorMessage);
      }

      // Parse success response
      const result = await response.json();
      console.log('Success response:', result);

      // Set timestamp
      const timestamp = new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' });
      dispatch({ type: 'SET_TIMESTAMP', timestamp });
      console.log('Form submitted at:', timestamp);

      // Mark as submitted and move to next step
      dispatch({ type: 'SET_SUBMITTED', isSubmitted: true });
      nextStep();
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Failed to submit application. Please try again.';
      dispatch({ type: 'SET_ERROR', error: errorMessage });
      console.error('Error submitting application:', err);
    } finally {
      dispatch({ type: 'SET_SUBMITTING', isSubmitting: false });
    }
  };

  const contextValue = useMemo(
    () => ({
      formState: state,
      updateFormField,
      nextStep,
      prevStep,
      resetForm,
      submitForm,
      clearError,
    }),
    [state]
  );

  return <FormContext.Provider value={contextValue}>{children}</FormContext.Provider>;
};

// Custom Hook
// eslint-disable-next-line react-refresh/only-export-components
export const useFormContext = () => {
  const context = useContext(FormContext);
  if (context === undefined) {
    throw new Error('useFormContext must be used within a FormProvider');
  }
  return context;
};