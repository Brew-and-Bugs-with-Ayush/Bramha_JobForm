import React, { useCallback } from 'react';
import { useFormContext } from '../../contexts/FormContext';
import Button from '../ui/Button';
import { CheckCircle } from 'lucide-react';

// Constants
const CONTACT_EMAIL = 'sanjana.senguptassg@gmail.com';

const ConfirmationStep: React.FC = () => {
  const { formState, prevStep, resetForm } = useFormContext();
  const { isSubmitted, submissionTimestamp } = formState;

  const handleReset = useCallback(() => {
    resetForm();
  }, [resetForm]);

  if (!isSubmitted) {
    return (
      <div className="text-center py-6 space-y-6" aria-live="polite">
        <h2 className="text-2xl font-bold text-white mb-4">Submission Not Complete</h2>
        <p className="text-zinc-300">
          It looks like your application wasn’t submitted successfully. Please go back and try again.
        </p>
        <div className="flex justify-center">
          <Button type="button" variant="outline" onClick={prevStep}>
            Back to Additional Info
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="text-center py-6 space-y-6" aria-live="polite">
      <div className="mb-6 flex justify-center">
        <CheckCircle
          className="w-16 h-16 text-green-500"
          aria-label="Application submitted successfully"
          role="img"
        />
      </div>

      <h2 className="text-2xl font-bold text-white mb-4">Application Submitted!</h2>

      <p className="text-zinc-300">
        Thank you for applying for the Video Editor position. We received your application on{' '}
        <span className="font-medium">{submissionTimestamp || 'May 23, 2025, 12:09 PM IST'}</span>. We’ll review it shortly.
      </p>

      <section
        className="bg-zinc-700/50 p-4 rounded-lg text-left"
        role="region"
        aria-labelledby="next-steps-heading"
      >
        <h3 id="next-steps-heading" className="text-white font-medium mb-2">
          What happens next?
        </h3>
        <ol className="list-decimal list-inside space-y-2 text-zinc-300">
          <li>Our team will review your application (typically within 5-7 business days)</li>
          <li>If selected, we’ll contact you to schedule an interview</li>
          <li>The interview process may include a skills assessment or sample editing task</li>
          <li>Final candidates will meet with the creative team for a final interview</li>
        </ol>
      </section>

      <p className="text-zinc-300 italic">
        Questions? Contact us at{' '}
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="font-medium text-blue-600 hover:underline"
          aria-label={`Email ${CONTACT_EMAIL}`}
        >
          {CONTACT_EMAIL}
        </a>
      </p>

      <Button
        variant="secondary"
        onClick={handleReset}
        className="mx-auto"
        aria-label="Submit another application"
      >
        Submit Another Application
      </Button>
    </div>
  );
};

export default React.memo(ConfirmationStep);