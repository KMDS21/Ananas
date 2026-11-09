import { forwardRef } from 'react'

const Input = forwardRef(function Input({ label, id, error, as: Tag = 'input', ...props }, ref) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm text-ink/70 font-medium">{label}</label>
      <Tag
        id={id}
        ref={ref}
        className={`glass px-4 py-3 text-ink bg-transparent placeholder-ink/40 focus:outline-none rounded-glass w-full ${error ? 'border-coral/80' : ''}`}
        {...props}
      />
      {error && <span className="text-coral text-xs">{error}</span>}
    </div>
  )
})

export default Input

