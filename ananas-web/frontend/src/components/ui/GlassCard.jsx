export default function GlassCard({ children, className = '', ...props }) {
  return (
    <div className={`glass p-6 ${className}`} {...props}>
      {children}
    </div>
  )
}

