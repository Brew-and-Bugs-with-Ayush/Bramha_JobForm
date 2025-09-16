import React, { useEffect, useRef } from 'react';
import { useFormContext, TOTAL_STEPS } from '../contexts/FormContext';
import FormProgress from './FormProgress';
import PersonalInfo from './steps/PersonalInfo';
import ProfessionalExperience from './steps/ProfessionalExperience';
import SkillsExpertise from './steps/SkillsExpertise';
import AvailabilityRates from './steps/AvailabilityRates';
import ConfirmationStep from './steps/ConfirmationStep';
import AdditionalInfo from './steps/AdditionalInfo';
import FormHeader from './FormHeader';

const ApplicationForm: React.FC = () => {
  const { formState, resetForm } = useFormContext();
  const { currentStep, isSubmitted, formData, submissionTimestamp } = formState;
  const formContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (formContainerRef.current) {
      const rect = formContainerRef.current.getBoundingClientRect();
      if (rect.top < 0 || rect.top > window.innerHeight) {
        window.scrollTo({
          top: formContainerRef.current.offsetTop - 20,
          behavior: 'smooth',
        });
      }
    }
  }, [currentStep]);

  const renderStep = () => {
    if (currentStep > TOTAL_STEPS && isSubmitted) {
      return (
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-bold text-green-400">✅ Application Submitted!</h2>
          <p className="text-gray-300">
            Thank you, <span className="font-semibold">{formData.firstName} {formData.lastName}</span>.
          </p>
          <p className="text-gray-400">
            We’ve received your application on {new Date(submissionTimestamp || '').toLocaleString()}.
          </p>

          <div className="mt-6 bg-zinc-800 rounded-lg p-4 text-left max-w-md mx-auto">
            <h3 className="text-lg font-semibold text-gray-200 mb-2">📋 Your Submission</h3>
            <ul className="text-gray-300 space-y-1 text-sm">
              <li><strong>Email:</strong> {formData.email}</li>
              <li><strong>Phone:</strong> {formData.phone}</li>
              <li><strong>Location:</strong> {formData.location}</li>
              <li><strong>Experience:</strong> {formData.yearsExperience} years</li>
              <li><strong>Portfolio:</strong> {formData.portfolioUrl || "N/A"}</li>
              <li><strong>LinkedIn:</strong> {formData.linkedinUrl || "N/A"}</li>
            </ul>
          </div>

          <div className="mt-6">
            <button
              onClick={resetForm}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
            >
              Submit Another Response
            </button>
          </div>
        </div>
      );
    }

    switch (currentStep) {
      case 1: return <PersonalInfo />;
      case 2: return <ProfessionalExperience />;
      case 3: return <SkillsExpertise />;
      case 4: return <AvailabilityRates />;
      case 5: return <AdditionalInfo />;
      case 6: return <ConfirmationStep />;
      default: return <PersonalInfo />;
    }
  };

  return (
    <main
      id="form-container"
      className="container mx-auto px-4 py-8 md:py-12 max-w-3xl scroll-mt-8"
      ref={formContainerRef}
      aria-label="Multi-step application form"
    >
      <FormHeader />
      <div className="bg-zinc-900 shadow-xl rounded-xl overflow-hidden border border-zinc-700 transition-shadow duration-500 hover:shadow-2xl hover:border-zinc-800">
        <FormProgress currentStep={currentStep} totalSteps={TOTAL_STEPS} />
        <div className="p-6 md:p-8" aria-live="polite">
          {renderStep()}
        </div>
      </div>
    </main>
  );
};

export default ApplicationForm;
