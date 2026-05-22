const variants = {
  primary: 'bg-wood text-white shadow-soft hover:bg-[#6a4f00]',
  secondary: 'border-2 border-wood bg-white text-wood hover:bg-cream',
  ghost: 'bg-transparent text-wood hover:bg-[rgba(121,89,0,0.08)]',
  light: 'bg-white text-wood shadow-soft hover:bg-cream',
}

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-sm',
}

export default function Button({
  as,
  children,
  className = '',
  icon: Icon,
  iconRight: IconRight,
  size = 'md',
  variant = 'primary',
  ...props
}) {
  const Component = as || 'button'
  const buttonProps =
    Component === 'button' && !props.type ? { type: 'button', ...props } : props

  return (
    <Component
      className={[
        'inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-normal transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wood disabled:cursor-not-allowed disabled:opacity-60',
        variants[variant],
        sizes[size],
        className,
      ].join(' ')}
      {...buttonProps}
    >
      {Icon ? <Icon aria-hidden="true" className="h-4 w-4" /> : null}
      <span>{children}</span>
      {IconRight ? <IconRight aria-hidden="true" className="h-4 w-4" /> : null}
    </Component>
  )
}
