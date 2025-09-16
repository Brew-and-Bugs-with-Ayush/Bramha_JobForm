import React from 'react';

interface RadioGroupProps {
  label: string;
  name: string;
  options: { value: string; label: string }[];
  selectedValue: string;
  onChange: (value: string) => void;
  required?: boolean;
  error?: string;
}

const RadioGroup: React.FC<RadioGroupProps> = ({
  label,
  name,
  options,
  selectedValue,
  onChange,
  required = false,
  error,
}) => {
  return (
    <div className="mb-4">
      <div className="block text-sm font-medium text-zinc-300 mb-2">
        {label} {required && <span className="text-red-500">*</span>}
      </div>
      
      <div className="space-y-2">
        {options.map((option) => (
          <div key={option.value} className="flex items-center">
            <input
              id={`${name}-${option.value}`}
              name={name}
              type="radio"
              value={option.value}
              checked={selectedValue === option.value}
              onChange={() => onChange(option.value)}
              className="h-4 w-4 text-white border-zinc-600 focus:ring-white bg-zinc-700"
            />
            <label
              htmlFor={`${name}-${option.value}`}
              className="ml-2 block text-sm text-zinc-300"
            >
              {option.label}
            </label>
          </div>
        ))}
      </div>
      
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
};

export default RadioGroup;