const sizes = {
  sm: 'h-8 w-8 p-1',
  md: 'h-9 w-9 p-1.5 sm:h-10 sm:w-10',
  lg: 'h-11 w-11 p-2',
}

export function Logo({ size = 'md', className = '' }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-2xl bg-ink shadow-md ring-1 ring-ink/20 ${sizes[size]} ${className}`}
    >
      <img src="/logo.png" alt="Orion" className="h-full w-full object-contain" width="40" height="40" />
    </span>
  )
}
