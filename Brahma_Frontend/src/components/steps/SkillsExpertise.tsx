import React, { useState } from 'react';
import { useFormContext } from '../../contexts/FormContext';
import Button from '../ui/Button';
import CheckboxGroup from '../ui/CheckboxGroup';
import FormField from '../ui/FormField';

const editingStyleOptions = [
  { value: 'commercial', label: 'Commercial/Advertising' },
  { value: 'documentary', label: 'Documentary' },
  { value: 'film', label: 'Film/Narrative' },
  { value: 'music-video', label: 'Music Video' },
  { value: 'corporate', label: 'Corporate/Training' },
  { value: 'social-media', label: 'Social Media' },
  { value: 'youtube', label: 'YouTube Content' },
  { value: 'wedding', label: 'Wedding/Events' },
  { value: 'animation', label: 'Animation/Motion Graphics' },
  { value: 'sports', label: 'Sports' },
];

interface SkillsExpertiseData {
  editingStyles: string[];
  otherSkills: string;
}

interface FormErrors {
  editingStyles: string;
  otherSkills: string;
}

const SkillsExpertise: React.FC = () => {
  const { formState, updateFormField, nextStep, prevStep } = useFormContext();
  const { formData } = formState as { formData: Partial<SkillsExpertiseData> };

  const [errors, setErrors] = useState<FormErrors>({
    editingStyles: '',
    otherSkills: '',
  });

  const validateField = (name: keyof FormErrors, value: string | string[]): string => {
    switch (name) {
      case 'editingStyles':
        return Array.isArray(value) && value.length > 0
          ? ''
          : 'Please select at least one editing style';
      case 'otherSkills':
        const trimmedValue = (value as string).trim();
        return trimmedValue.length <= 500
          ? ''
          : 'Other skills description must be 500 characters or less';
      default:
        return '';
    }
  };

  const handleEditingStylesChange = (selectedStyles: string[]) => {
    updateFormField('editingStyles', selectedStyles);
    const error = validateField('editingStyles', selectedStyles);
    setErrors((prev) => ({ ...prev, editingStyles: error }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    const { name, value } = e.target;
    updateFormField(name as keyof SkillsExpertiseData, value);
    const error = validateField(name as keyof FormErrors, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {
      editingStyles: validateField('editingStyles', formData.editingStyles || []),
      otherSkills: validateField('otherSkills', formData.otherSkills || ''),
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
      <h2 className="text-xl font-bold text-white mb-4">Skills & Expertise</h2>
      <p className="mb-6 text-zinc-300">
        Tell us about your specific video editing skills and areas of expertise.
      </p>

      <CheckboxGroup
        label="Video Editing Styles"
        options={editingStyleOptions}
        selectedValues={formData.editingStyles || []}
        onChange={handleEditingStylesChange}
        required
        error={errors.editingStyles}
        aria-invalid={!!errors.editingStyles}
        aria-describedby={errors.editingStyles ? 'editingStyles-error' : undefined}
      />

      <FormField
        label="Other Skills & Specializations"
        name="otherSkills"
        as="textarea"
        placeholder="Please share any other skills or specializations you have, such as color grading, sound design, VFX, etc."
        value={formData.otherSkills || ''}
        onChange={handleChange}
        error={errors.otherSkills}
        aria-invalid={!!errors.otherSkills}
        aria-describedby={errors.otherSkills ? 'otherSkills-error' : undefined}
      />

      <div className="mt-8 flex justify-between">
        <Button type="button" variant="outline" onClick={prevStep}>
          Back
        </Button>
        <Button type="submit" variant="primary">
          Continue to Availability
        </Button>
      </div>
    </form>
  );
};

export default React.memo(SkillsExpertise);