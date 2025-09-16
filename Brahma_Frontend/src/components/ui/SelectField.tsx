import React from 'react';

interface SelectFieldProps {
  label: string;
  name: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  required?: boolean;
  error?: string;
  className?: string;
  placeholder?: string;
}

const SelectField: React.FC<SelectFieldProps> = ({
  label,
  name,
  options,
  value,
  onChange,
  required = false,
  error,
  className = '',
  placeholder = 'Select an option',
}) => {
  return (
    <div className={`mb-4 ${className}`}>
      <label 
        htmlFor={name} 
        className="block text-sm font-medium text-zinc-300 mb-1"
      >
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className={`w-full px-3 py-2 bg-zinc-700 border ${
          error ? 'border-red-500' : 'border-zinc-600'
        } rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent transition duration-200 text-white`}
      >
        <option value="" disabled className="text-zinc-400">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value} className="text-white">
            {option.label}
          </option>
        ))}
      </select>
      
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
};

export default SelectField;