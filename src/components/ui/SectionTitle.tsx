type Props = {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  light?: boolean
}

export function SectionTitle({ eyebrow, title, description, align = 'center', light = false }: Props) {
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start'
  return (
    <div className={`flex flex-col gap-3 ${alignClass}`}>
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] ${
            light ? 'text-ocre-light' : 'text-terracota'
          }`}
        >
          <span className={`hidden h-px w-8 sm:block ${light ? 'bg-ocre-light/70' : 'bg-terracota/50'}`} />
          {eyebrow}
          <span className={`hidden h-px w-8 sm:block ${light ? 'bg-ocre-light/70' : 'bg-terracota/50'}`} />
        </span>
      )}
      <h2
        className={`font-display text-4xl font-semibold leading-tight sm:text-5xl ${
          light ? 'text-crema' : 'text-carbon'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`max-w-2xl text-base leading-relaxed sm:text-lg ${light ? 'text-crema/80' : 'text-carbon-soft'}`}>
          {description}
        </p>
      )}
    </div>
  )
}
