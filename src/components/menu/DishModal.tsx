import { useEffect, useRef } from 'react'
import { X, UtensilsCrossed } from 'lucide-react'
import type { Dish } from '../../data/dishes'
import { categoryLabels } from '../../data/dishes'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'

type Props = {
  dish: Dish
  onClose: () => void
}

export function DishModal({ dish, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={dish.name}
    >
      <div className="absolute inset-0 bg-carbon/70 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-hueso shadow-2xl md:flex-row">
        <div className="relative md:w-1/2">
          <img
            src={dish.image}
            alt={dish.name}
            className="h-64 w-full object-cover md:h-full md:min-h-[420px]"
          />
          <div className="absolute left-4 top-4 rounded-full bg-carbon/70 px-3 py-1 text-xs font-medium text-crema backdrop-blur">
            {categoryLabels[dish.category]}
          </div>
        </div>
        <div className="flex flex-1 flex-col overflow-y-auto p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracota">Cocina cusqueña</p>
              <h2 className="mt-2 font-display text-4xl font-semibold leading-tight text-carbon">{dish.name}</h2>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Cerrar detalle"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-carbon/10 text-carbon hover:bg-carbon/5"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <p className="mt-4 font-display text-3xl font-semibold text-terracota">S/ {dish.price}</p>
          <p className="mt-4 text-base leading-relaxed text-carbon-soft">{dish.description}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {dish.tags.map((tag) => (
              <Badge key={tag} tag={tag} />
            ))}
          </div>

          {dish.pairing && (
            <div className="mt-6 rounded-xl bg-crema p-4">
              <p className="flex items-center gap-2 text-sm font-semibold text-carbon">
                <UtensilsCrossed className="h-4 w-4 text-terracota" aria-hidden="true" />
                Maridaje sugerido
              </p>
              <p className="mt-2 text-sm leading-relaxed text-carbon-soft">{dish.pairing}</p>
            </div>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/contacto" variant="primary">
              Reservar mesa
            </Button>
            <Button type="button" variant="ghost" onClick={onClose}>
              Volver al menú
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
