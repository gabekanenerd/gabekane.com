import React from 'react'

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, error, className = '', ...props }, ref) => {
    return (
      <div className="flex items-start">
        <div className="flex items-center h-5">
          <input
            ref={ref}
            type="checkbox"
            className={`w-4 h-4 text-primary bg-white border-gray/30 rounded focus:ring-2 focus:ring-primary ${
              error ? 'border-red-500' : ''
            } ${className}`}
            {...props}
          />
        </div>
        {label && (
          <div className="ml-3">
            <label htmlFor={props.id} className="text-sm text-gray-dark">
              {label}
            </label>
            {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
          </div>
        )}
      </div>
    )
  }
)

Checkbox.displayName = 'Checkbox'
