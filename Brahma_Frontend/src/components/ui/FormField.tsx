import React from 'react';

interface FormFieldProps {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  required?: boolean;
  error?: string;
  className?: string;
  as?: 'input' | 'textarea';
  min?: string;
  max?: string;
}

const FormField: React.FC<FormFieldProps> = ({
  label,
  name,
  type = 'text',
  placeholder,
  value,
  onChange,
  required = false,
  error,
  className = '',
  as = 'input',
  min,
  max,
}) => {
  return (
    <div className={`mb-4 ${className}`}>
      <label 
        htmlFor={name} 
        className="block text-sm font-medium text-zinc-300 mb-1"
      >
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      
      {as === 'textarea' ? (
        <textarea
          id={name}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          className={`w-full px-3 py-2 bg-zinc-700 border ${
            error ? 'border-red-500' : 'border-zinc-600'
          } rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent transition duration-200 min-h-[120px] text-white placeholder-zinc-400`}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          min={min}
          max={max}
          className={`w-full px-3 py-2 bg-zinc-700 border ${
            error ? 'border-red-500' : 'border-zinc-600'
          } rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent transition duration-200 text-white placeholder-zinc-400`}
        />
      )}
      
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
};

export default FormField;