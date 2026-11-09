export default function Button({ children, variant = 'primary', href, className = '', ...props }) {
  const cls = `btn ${variant === 'ghost' ? 'ghost' : ''} ${className}`.trim()
  if (href) return <a href={href} className={cls}>{children}</a>
  return <button className={cls} {...props}>{children}</button>
}

