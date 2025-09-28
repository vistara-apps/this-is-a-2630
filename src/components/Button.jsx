import React from 'react'

const Button = ({ children, variant = 'primary', size = 'md', className = '', ...props }) => {
  const variants = {
    primary: 'btn-primary',
    secondary: 'bg-dark-700 border border-dark-600 text-gray-200 hover:bg-dark-600',
    outline: 'border border-primary-600 text-primary-400 hover:bg-primary-600 hover:text-white',
    destructive: 'bg-red-600 border border-red-500 text-white hover:bg-red-700',
    icon: 'bg-transparent border-0 text-gray-400 hover:text-white p-2'
  }

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base'
  }

  return (
    <button
      className={`
        inline-flex items-center justify-center rounded-md font-medium
        transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500
        ${variants[variant]} ${sizes[size]} ${className}
      `}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button