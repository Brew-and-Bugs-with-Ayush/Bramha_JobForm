import React, { useState } from 'react';
import { useFormContext } from '../../contexts/FormContext';
import FormField from '../ui/FormField';
import Button from '../ui/Button';
import CheckboxGroup from '../ui/CheckboxGroup';
import SelectField from '../ui/SelectField';

const experienceOptions = [
  { value: 'less-than-1', label: 'Less than 1 year' },
  { value: '1-2', label: '1-2 years' },
  { value: '3-5', label: '3-5 years' },
  { value: '5-10', label: '5-10 years' },
  { value: 'more-than-10', label: 'More than 10 years' },
];

const softwareOptions = [
  { value: 'premiere-pro', label: 'Adobe Premiere Pro' },
  { value: 'after-effects', label: 'Adobe After Effects' },
  { value: 'final-cut', label: 'Final Cut Pro' },
  { value: 'davinci-resolve', label: 'DaVinci Resolve' },
  { value: 'avid', label: 'Avid Media Composer' },
  { value: 'vegas', label: 'Sony Vegas Pro' },
  { value: 'blender', label: 'Blender' },
  { value: 'lightworks', label: 'Lightworks' },
];

interface ProfessionalExperienceData {
  yearsExperience: string;
  softwareExpertise: string[];
  portfolioUrl: string;
  linkedinUrl: string;
}

interface FormErrors {
  yearsExperience: string;
  softwareExpertise: string;
  portfolioUrl: string;
  linkedinUrl: string;
}

const ProfessionalExperience: React.FC = () => {
  const { formState, updateFormField, nextStep, prevStep } = useFormContext();
  const { formData } = formState as { formData: Partial<ProfessionalExperienceData> };

  const [errors, setErrors] = useState<FormErrors>({
    yearsExperience: '',
    softwareExpertise: '',
    portfolioUrl: '',
    linkedinUrl: '',
  });

  const validateUrl = (url: string, fieldName: string): string => {
    if (!url) return '';
    const trimmedUrl = url.trim();
    try {
      new URL(trimmedUrl);
      return '';
    } catch {
      return `Please enter a valid ${fieldName} URL`;
    }
  };

  const validateField = (name: keyof FormErrors, value: string | string[]): string => {
    switch (name) {
      case 'yearsExperience':
        return value ? '' : 'Please select your experience';
      case 'softwareExpertise':
        return Array.isArray(value) && value.length > 0
          ? ''
          : 'Please select at least one software';
      case 'portfolioUrl':
        return validateUrl(value as string, 'portfolio');
      case 'linkedinUrl':
        return validateUrl(value as string, 'LinkedIn');
      default:
        return '';
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    const trimmedValue = value.trim();
    updateFormField(name as keyof ProfessionalExperienceData, value);

    const error = validateField(name as keyof FormErrors, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleSoftwareChange = (selectedSoftware: string[]) => {
    updateFormField('softwareExpertise', selectedSoftware);
    const error = validateField('softwareExpertise', selectedSoftware);
    setErrors((prev) => ({ ...prev, softwareExpertise: error }));
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {
      yearsExperience: validateField('yearsExperience', formData.yearsExperience || ''),
      softwareExpertise: validateField('softwareExpertise', formData.softwareExpertise || []),
      portfolioUrl: validateField('portfolioUrl', formData.portfolioUrl || ''),
      linkedinUrl: validateField('linkedinUrl', formData.linkedinUrl || ''),
    };

    setErrors(newErrors);
    return !Object.values(newErrors).some((error) => error);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      nextStep();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-xl font-bold text-white mb-4">Professional Experience</h2>
      <p className="mb-6 text-zinc-300">
        Tell us about your professional experience in video editing.
      </p>

      <SelectField
        label="Years of Video Editing Experience"
        name="yearsExperience"
        options={experienceOptions}
        value={formData.yearsExperience || ''}
        onChange={handleChange}
        required
        error={errors.yearsExperience}
        placeholder="Select your experience"
        aria-invalid={!!errors.yearsExperience}
        aria-describedby={errors.yearsExperience ? 'yearsExperience-error' : undefined}
      />

      <CheckboxGroup
        label="Video Editing Software Expertise"
        options={softwareOptions}
        selectedValues={formData.softwareExpertise || []}
        onChange={handleSoftwareChange}
        required
        error={errors.softwareExpertise}
        aria-invalid={!!errors.softwareExpertise}
        aria-describedby={errors.softwareExpertise ? 'softwareExpertise-error' : undefined}
      />

      <FormField
        label="Portfolio URL"
        name="portfolioUrl"
        type="url"
        placeholder="https://yourportfolio.com"
        value={formData.portfolioUrl || ''}
        onChange={handleChange}
        error={errors.portfolioUrl}
        aria-invalid={!!errors.portfolioUrl}
        aria-describedby={errors.portfolioUrl ? 'portfolioUrl-error' : undefined}
      />

      <FormField
        label="LinkedIn Profile"
        name="linkedinUrl"
        type="url"
        placeholder="https://linkedin.com/in/your-profile"
        value={formData.linkedinUrl || ''}
        onChange={handleChange}
        error={errors.linkedinUrl}
        aria-invalid={!!errors.linkedinUrl}
        aria-describedby={errors.linkedinUrl ? 'linkedinUrl-error' : undefined}
      />

      <div className="mt-8 flex justify-between">
        <Button type="button" variant="outline" onClick={prevStep}>
          Back
        </Button>
        <Button type="submit" variant="primary">
          Continue to Skills
        </Button>
      </div>
    </form>
  );
};

export default React.memo(ProfessionalExperience);