import React from 'react';

interface FormFieldProps {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onClick?: (e: React.MouseEvent<HTMLInputElement>) => void;
  required?: boolean;
  error?: string;
  placeholder?: string;
  min?: string;
  className?: string;
  rows?: number; // Naya prop textarea ke liye
}

const FormField: React.FC<FormFieldProps> = ({
  label,
  name,
  type = 'text',
  value,
  onChange,
  onClick,
  required = false,
  error,
  placeholder,
  min,
  className = '',
  rows = 5, // Default rows
}) => {
  // Common styling for both input and textarea
  const baseStyles = `w-full px-3 py-2 bg-zinc-800/50 border ${
    error ? 'border-red-500' : 'border-zinc-600'
  } rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent transition duration-200 text-white placeholder-zinc-400`;

  return (
    <div className={`mb-4 ${className}`}>
      <label 
        htmlFor={name} 
        className="block text-sm font-medium text-zinc-300 mb-1"
      >
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      
      {type === 'textarea' ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          placeholder={placeholder}
          rows={rows}
          className={`${baseStyles} resize-y min-h-[120px]`}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onClick={onClick}
          required={required}
          placeholder={placeholder}
          min={min}
          className={baseStyles}
        />
      )}
      
      {error && <p className="mt-1 text-sm text-red-500" id={`${name}-error`}>{error}</p>}
    </div>
  );
};

export default FormField;