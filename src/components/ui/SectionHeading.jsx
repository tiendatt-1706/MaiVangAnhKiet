export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}) {
  const isCenter = align === 'center'

  return (
    <div
      className={[
        'max-w-3xl',
        isCenter ? 'mx-auto text-center' : '',
        className,
      ].join(' ')}
    >
      {eyebrow ? (
        <p className="mb-3 text-xs font-bold uppercase tracking-normal text-wood">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-display text-3xl font-bold leading-tight text-wood sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-base leading-7 text-muted">{description}</p>
      ) : null}
    </div>
  )
}
