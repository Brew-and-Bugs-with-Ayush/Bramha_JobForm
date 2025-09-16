import React from 'react';

interface FormProgressProps {
  currentStep: number;
  totalSteps: number;
}

const steps = [
  { id: 1, title: 'Personal' },
  { id: 2, title: 'Experience' },
  { id: 3, title: 'Skills' },
  { id: 4, title: 'Availability' },
  { id: 5, title: 'Additional' },
  { id: 6, title: 'Confirmation' },
];

const FormProgress: React.FC<FormProgressProps> = ({ currentStep, totalSteps }) => {
  const progressPercentage = ((currentStep - 1) / (totalSteps - 1)) * 100;

  const getProgressColor = (step: number) => {
    if (step < currentStep) return 'bg-green-500 shadow-[0_0_20px_rgba(34,197,94,0.6)]';
    if (step === currentStep) return 'bg-blue-600 shadow-[0_0_20px_rgba(37,99,235,0.6)]';
    return 'bg-zinc-600';
  };

  return (
    <div className="bg-zinc-800/50 px-6 py-6 border-b border-zinc-700">
      {/* Desktop version */}
      <div className="hidden md:grid grid-cols-6 gap-4" role="progressbar" aria-valuenow={currentStep} aria-valuemin={1} aria-valuemax={totalSteps} aria-label={`Step ${currentStep} of ${totalSteps}`}>
        {steps.map((step) => (
          <div key={step.id} className="flex flex-col items-center relative">
            <div className="flex items-center w-full">
              <div
                className={`w-7 h-8 rounded-full flex items-center justify-center text-base font-bold transition-all duration-500 ${
                  step.id === currentStep
                    ? 'bg-blue-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.6)] scale-110'
                    : step.id < currentStep
                    ? 'bg-green-500 text-white shadow-[0_0_20px_rgba(34,197,94,0.6)]'
                    : 'bg-zinc-600 text-white'
                }`}
                aria-label={step.id < currentStep ? `Step ${step.id} completed` : `Step ${step.id}`}
              >
                {step.id < currentStep ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-label="Checkmark indicating completion"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                ) : (
                  step.id
                )}
              </div>
              {step.id < steps.length && (
                <div
                  className={`h-1.5 w-full transition-all duration-500 rounded-full ${
                    step.id < currentStep ? 'bg-green-500 shadow-[0_0_20px_rgba(34,197,94,0.6)]' : 'bg-zinc-600'
                  }`}
                ></div>
              )}
            </div>
            <span
              className={`mt-3 text-white font-medium transition-all duration-300 ${
                step.id === currentStep ? 'text-white scale-110' : 'text-zinc-300'
              }`}
            >
              {step.title}
            </span>
          </div>
        ))}
      </div>

      {/* Mobile version */}
      <div className="md:hidden">
        <div className="flex justify-between mb-3">
          <span className="text-base font-medium text-zinc-300">
            Step {currentStep} of {totalSteps}
          </span>
          <span className="text-base font-medium text-white bg-zinc-800 px-3 py-1 rounded-full shadow-[0_0_15px_rgba(255,255,255,0.1)]">
            {steps[currentStep - 1].title} ({Math.round(progressPercentage)}%)
          </span>
        </div>
        <div
          className="w-full bg-zinc-700 rounded-full h-3 overflow-hidden shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)]"
          role="progressbar"
          aria-valuenow={currentStep}
          aria-valuemin={1}
          aria-valuemax={totalSteps}
          aria-label={`Step ${currentStep} of ${totalSteps}`}
        >
          <div
            className="bg-blue-600 h-full rounded-full transition-all duration-500 shadow-[0_0_20px_rgba(37,99,235,0.6)]"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>

      {/* Progress Bar with Percentage */}
      <div className="flex items-center gap-4 mt-6">
        <div className="flex-1">
          <div className="grid grid-cols-6 gap-1.5 h-2">
            {steps.map((step) => (
              <div
                key={step.id}
                className={`h-full rounded-full transition-all duration-500 ${getProgressColor(step.id)}`}
              />
            ))}
          </div>
        </div>
        <span className="bg-zinc-800 px-3 py-1 rounded-full text-white shadow-[0_0_15px_rgba(255,255,255,0.1)] text-base font-medium">
          {Math.round(progressPercentage)}%
        </span>
      </div>
    </div>
  );
};

export default FormProgress;