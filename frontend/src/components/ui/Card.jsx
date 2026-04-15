import React from 'react'

export const Card = ({ className = '', children, ...props }) => {
  return (
    <div
      className={`
        bg-white rounded-lg shadow-md border border-gray-100
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  )
}

export const CardHeader = ({ className = '', children, ...props }) => {
  return (
    <div
      className={`px-6 py-4 border-b border-gray-100 ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export const CardBody = ({ className = '', children, ...props }) => {
  return (
    <div className={`px-6 py-4 ${className}`} {...props}>
      {children}
    </div>
  )
}

export const CardFooter = ({ className = '', children, ...props }) => {
  return (
    <div
      className={`px-6 py-4 border-t border-gray-100 ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
