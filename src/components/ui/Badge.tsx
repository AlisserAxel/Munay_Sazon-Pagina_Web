import { Flame, Leaf, Star, UtensilsCrossed } from 'lucide-react'
import type { DishTag } from '../../data/dishes'
import { tagLabels } from '../../data/dishes'

const tagConfig: Record<DishTag, { icon: typeof Star; className: string }> = {
  picante: { icon: Flame, className: 'bg-red-50 text-red-700 border-red-200' },
  vegetariano: { icon: Leaf, className: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  recomendado: { icon: Star, className: 'bg-amber-50 text-amber-700 border-amber-200' },
  tradicional: { icon: UtensilsCrossed, className: 'bg-stone-100 text-stone-700 border-stone-200' },
}

export function Badge({ tag }: { tag: DishTag }) {
  const { icon: Icon, className } = tagConfig[tag]
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium ${className}`}>
      <Icon className="h-3 w-3" aria-hidden="true" />
      {tagLabels[tag]}
    </span>
  )
}
