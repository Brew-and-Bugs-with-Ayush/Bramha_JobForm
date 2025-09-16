import React from 'react';

interface CheckboxGroupProps {
  label: string;
  options: { value: string; label: string }[];
  selectedValues: string[];
  onChange: (selectedValues: string[]) => void;
  required?: boolean;
  error?: string;
}

const CheckboxGroup: React.FC<CheckboxGroupProps> = ({
  label,
  options,
  selectedValues,
  onChange,
  required = false,
  error,
}) => {
  const handleChange = (value: string) => {
    const newValues = selectedValues.includes(value)
      ? selectedValues.filter((v) => v !== value)
      : [...selectedValues, value];
    
    onChange(newValues);
  };

  return (
    <div className="mb-4">
      <div className="block text-sm font-medium text-zinc-300 mb-2">
        {label} {required && <span className="text-red-500">*</span>}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        {options.map((option) => (
          <div key={option.value} className="flex items-center">
            <input
              id={`${option.value}`}
              type="checkbox"
              value={option.value}
              checked={selectedValues.includes(option.value)}
              onChange={() => handleChange(option.value)}
              className="h-4 w-4 text-white border-zinc-600 rounded focus:ring-white bg-zinc-700"
            />
            <label
              htmlFor={`${option.value}`}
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

export default CheckboxGroup;