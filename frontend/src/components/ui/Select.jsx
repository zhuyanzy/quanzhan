import React from 'react';

/**
 * @typedef {Object} SelectOption
 * @property {string} value
 * @property {string} label
 */

/**
 * @param {Object} props
 * @param {string} props.label
 * @param {SelectOption[]} props.options
 * @param {string} [props.error]
 * @param {string} [props.className='']
 * @param {React.SelectHTMLAttributes<HTMLSelectElement>} props.rest
 */
export const Select = ({
  label,
  options,
  error,
  className = '',
  ...rest
}) => {
  const selectClasses = `
    w-full px-3 py-2 border rounded-md shadow-sm bg-white
    focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
    transition-colors duration-200
    ${error ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-gray-300'}
    ${className}
  `;

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
          {rest.required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <select className={selectClasses} {...rest}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
};
