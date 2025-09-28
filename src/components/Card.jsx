import React from 'react'

const Card = ({ children, className = '', variant = 'default', ...props }) => {
  const variants = {
    default: 'card-dark',
    elevated: 'card-elevated',
    outline: 'bg-transparent border border-dark-600'
  }

  return (
    <div 
      className={`rounded-lg p-6 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card