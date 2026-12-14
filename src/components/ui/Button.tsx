import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost'
type Size = 'md' | 'lg'

const variants: Record<Variant, string> = {
  primary:
    'bg-terracota text-crema hover:bg-terracota-dark shadow-sm',
  secondary:
    'bg-ocre text-carbon hover:bg-ocre-light shadow-sm',
  outline:
    'border border-crema/70 text-crema hover:bg-crema hover:text-carbon',
  ghost:
    'text-terracota hover:bg-terracota/10',
}

const sizes: Record<Size, string> = {
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-base',
}

type BaseProps = {
  variant?: Variant
  size?: Size
  className?: string
  children: ReactNode
}

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { to?: undefined; href?: undefined }

type LinkProps = BaseProps & { to: string; href?: undefined; type?: never; onClick?: () => void }
type AnchorProps = BaseProps & { href: string; to?: undefined; type?: never; onClick?: () => void }

export function Button(props: ButtonProps | LinkProps | AnchorProps) {
  const { variant = 'primary', size = 'md', className = '', children } = props
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-wide transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocre focus-visible:ring-offset-2 focus-visible:ring-offset-carbon disabled:opacity-60 disabled:cursor-not-allowed'
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} className={classes} onClick={props.onClick}>
        {children}
      </Link>
    )
  }
  if ('href' in props && props.href) {
    return (
      <a href={props.href} className={classes} target={props.href.startsWith('http') ? '_blank' : undefined} rel={props.href.startsWith('http') ? 'noopener noreferrer' : undefined}>
        {children}
      </a>
    )
  }
  const { variant: _v, size: _s, className: _c, ...rest } = props as ButtonProps
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  )
}
