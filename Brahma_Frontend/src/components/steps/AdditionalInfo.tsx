import React, { useCallback } from 'react';
import { useFormContext } from '../../contexts/FormContext';
import Button from '../ui/Button';
import FormField from '../ui/FormField';
import SelectField from '../ui/SelectField';

const heardFromOptions = [
  { value: 'job-board', label: 'Job Board' },
  { value: 'social-media', label: 'Social Media' },
  { value: 'referral', label: 'Referral' },
  { value: 'company-website', label: 'Company Website' },
  { value: 'search-engine', label: 'Search Engine' },
  { value: 'other', label: 'Other' },
];

const AdditionalInfo: React.FC = () => {
  const { formState, updateFormField, submitForm, prevStep } = useFormContext();
  const { formData, isSubmitting, error } = formState;

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    await submitForm();
  }, [submitForm]);

  return (
    <form onSubmit={handleSubmit} className="space-y-6 transition-all duration-300">
      <h2 className="text-xl font-bold text-white mb-4">Additional Information</h2>
      <p className="mb-6 text-zinc-300">
        Please provide any additional information that might help us understand why you're a great fit for this role.
      </p>

      {error && (
        <div
          className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400"
          role="alert"
        >
          <p className="flex items-center">
            <span className="mr-2">⚠</span>
            {error} Please check all previous steps for missing or invalid fields.
          </p>
        </div>
      )}

      <FormField
        label="Cover Letter / Introduction"
        name="coverLetter"
        as="textarea"
        placeholder="Tell us why you're interested in this position and what makes you a great video editor..."
        value={formData.coverLetter || ''}
        onChange={(e) => updateFormField('coverLetter', e.target.value)}
        required
        aria-required="true"
        aria-describedby={error && error.includes('coverLetter') ? 'coverLetter-error' : undefined}
      />

      <SelectField
        label="How did you hear about this position?"
        name="heardFrom"
        options={heardFromOptions}
        value={formData.heardFrom || ''}
        onChange={(e) => updateFormField('heardFrom', e.target.value)}
        placeholder="Select an option"
      />

      <div className="mt-8 flex justify-between items-center">
        <Button type="button" variant="outline" onClick={prevStep} disabled={isSubmitting}>
          Back
        </Button>
        <Button
          type="submit"
          variant="primary"
          isLoading={isSubmitting}
          disabled={isSubmitting}
          aria-label="Submit application"
        >
          {isSubmitting ? 'Submitting...' : 'Submit Application'}
        </Button>
      </div>
    </form>
  );
};

export default React.memo(AdditionalInfo);