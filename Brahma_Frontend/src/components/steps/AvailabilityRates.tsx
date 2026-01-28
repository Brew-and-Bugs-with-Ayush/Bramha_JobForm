import React, { useState } from 'react';
import { useFormContext } from '../../contexts/FormContext';
import Button from '../ui/Button';
import SelectField from '../ui/SelectField';
import FormField from '../ui/FormField';

const availabilityOptions = [
  { value: 'full-time', label: 'Full-time' },
  { value: 'part-time', label: 'Part-time' },
  { value: 'contract', label: 'Contract/Project-based' },
  { value: 'freelance', label: 'Freelance' },
];

interface AvailabilityRatesData {
  availability: string;
  startDate: string;
}

interface FormErrors {
  availability: string;
  startDate: string;
}

const AvailabilityRates: React.FC = () => {
  const { formState, updateFormField, nextStep, prevStep } = useFormContext();
  const { formData } = formState as { formData: Partial<AvailabilityRatesData> };

  const [errors, setErrors] = useState<FormErrors>({
    availability: '',
    startDate: '',
  });

  // Dynamic date (Today's date in YYYY-MM-DD format)
  const today = new Date().toISOString().split('T')[0];

  const validateField = (name: keyof FormErrors, value: string): string => {
    switch (name) {
      case 'availability':
        return value ? '' : 'Please select your availability';
      case 'startDate':
        if (!value) return 'Please provide a start date';
        if (value < today) return 'Start date cannot be in the past';
        const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
        return dateRegex.test(value) ? '' : 'Please enter a valid date (YYYY-MM-DD)';
      default:
        return '';
    }
  };

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    updateFormField(name as keyof AvailabilityRatesData, value);
    const error = validateField(name as keyof FormErrors, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    updateFormField(name as keyof AvailabilityRatesData, value);
    const error = validateField(name as keyof FormErrors, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  // Naya function: Input par click karte hi calendar khulega
  const handleInputClick = (e: React.MouseEvent<HTMLInputElement>) => {
    if ('showPicker' in e.currentTarget) {
      try {
        e.currentTarget.showPicker();
      } catch (err) {
        console.error("Browser doesn't support showPicker via JS", err);
      }
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {
      availability: validateField('availability', formData.availability || ''),
      startDate: validateField('startDate', formData.startDate || ''),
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
      <h2 className="text-xl font-bold text-white mb-4">Availability</h2>
      <p className="mb-6 text-zinc-300">
        Tell us about your availability and preferred start date.
      </p>

      <SelectField
        label="Availability"
        name="availability"
        options={availabilityOptions}
        value={formData.availability || ''}
        onChange={handleSelectChange}
        required
        error={errors.availability}
        placeholder="Select your availability"
      />

      <FormField
        label="Earliest Start Date"
        name="startDate"
        type="date"
        value={formData.startDate || ''}
        onChange={handleChange}
        onClick={handleInputClick} // <--- Added Click Handler
        required
        error={errors.startDate}
        min={today}
        className="cursor-pointer" // CSS se pata chale ki clickable hai
      />

      <div className="mt-8 flex justify-between">
        <Button type="button" variant="outline" onClick={prevStep}>
          Back
        </Button>
        <Button type="submit" variant="primary">
          Continue to Additional Info
        </Button>
      </div>
    </form>
  );
};

export default React.memo(AvailabilityRates);