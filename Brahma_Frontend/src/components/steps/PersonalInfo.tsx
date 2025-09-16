import React, { useState } from 'react';
import { useFormContext } from '../../contexts/FormContext';
import FormField from '../ui/FormField';
import Button from '../ui/Button';

interface PersonalInfoData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  location: string;
}

interface FormErrors {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  location: string;
}

const PersonalInfo: React.FC = () => {
  const { formState, updateFormField, nextStep } = useFormContext();
  const { formData } = formState as { formData: Partial<PersonalInfoData> };

  const [errors, setErrors] = useState<FormErrors>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    location: '',
  });

  const validateEmail = (email: string): string => {
    const trimmedEmail = email.trim();
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return trimmedEmail
      ? regex.test(trimmedEmail)
        ? ''
        : 'Please enter a valid email address'
      : 'Email is required';
  };

  const validatePhone = (phone: string): string => {
    const trimmedPhone = phone.trim();
    const regex = /^(?:\+?\d{1,3}[- ]?)?\(?\d{3}\)?[- ]?\d{3}[- ]?\d{4}$/;
    return trimmedPhone
      ? regex.test(trimmedPhone)
        ? ''
        : 'Please enter a valid phone number (e.g., 123-456-7890)'
      : 'Phone number is required';
  };

  const validateField = (name: keyof FormErrors, value: string): string => {
    const trimmedValue = value.trim();
    switch (name) {
      case 'firstName':
      case 'lastName':
      case 'location':
        return trimmedValue ? '' : `${name === 'firstName' ? 'First' : name === 'lastName' ? 'Last' : ''} ${name === 'location' ? 'Location' : 'name'} is required`;
      case 'email':
        return validateEmail(value);
      case 'phone':
        return validatePhone(value);
      default:
        return '';
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const trimmedValue = value.trim();
    updateFormField(name as keyof PersonalInfoData, value);

    const error = validateField(name as keyof FormErrors, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {
      firstName: validateField('firstName', formData.firstName || ''),
      lastName: validateField('lastName', formData.lastName || ''),
      email: validateField('email', formData.email || ''),
      phone: validateField('phone', formData.phone || ''),
      location: validateField('location', formData.location || ''),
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
      <h2 className="text-xl font-bold text-white mb-4">Personal Information</h2>
      <p className="mb-6 text-zinc-300">
        Tell us about yourself. We'll use this information to contact you about the position.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          label="First Name"
          name="firstName"
          placeholder="John"
          value={formData.firstName || ''}
          onChange={handleChange}
          required
          error={errors.firstName}
          aria-invalid={!!errors.firstName}
          aria-describedby={errors.firstName ? 'firstName-error' : undefined}
        />

        <FormField
          label="Last Name"
          name="lastName"
          placeholder="Doe"
          value={formData.lastName || ''}
          onChange={handleChange}
          required
          error={errors.lastName}
          aria-invalid={!!errors.lastName}
          aria-describedby={errors.lastName ? 'lastName-error' : undefined}
        />
      </div>

      <FormField
        label="Email Address"
        name="email"
        type="email"
        placeholder="john.doe@example.com"
        value={formData.email || ''}
        onChange={handleChange}
        required
        error={errors.email}
        aria-invalid={!!errors.email}
        aria-describedby={errors.email ? 'email-error' : undefined}
      />

      <FormField
        label="Phone Number"
        name="phone"
        type="tel"
        placeholder="(123) 456-7890"
        value={formData.phone || ''}
        onChange={handleChange}
        required
        error={errors.phone}
        aria-invalid={!!errors.phone}
        aria-describedby={errors.phone ? 'phone-error' : undefined}
      />

      <FormField
        label="Location"
        name="location"
        placeholder="City, State, Country"
        value={formData.location || ''}
        onChange={handleChange}
        required
        error={errors.location}
        aria-invalid={!!errors.location}
        aria-describedby={errors.location ? 'location-error' : undefined}
      />

      <div className="mt-8 flex justify-end">
        <Button type="submit" variant="primary">
          Continue to Experience
        </Button>
      </div>
    </form>
  );
};

export default React.memo(PersonalInfo);