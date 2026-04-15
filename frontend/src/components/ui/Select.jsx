import React from 'react'

export const Select = ({ 
  label, 
  options, 
  className = '', 
  id, 
  children,
  ...props 
}) => {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-')
  
  return (
    <div className="mb-4">
      {label && (
        <label 
          htmlFor={inputId}
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          {label}
        </label>
      )}
      <select
        id={inputId}
        className={`
          w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
          ${className}
        `}
        {...props}
      >
        {options ? options.map((opt, idx) => (
          <option key={idx} value={opt.value}>{opt.label}</option>
        )) : children}
      </select>
    </div>
  )
}
