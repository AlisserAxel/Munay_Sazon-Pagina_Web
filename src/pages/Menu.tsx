import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Search, X } from 'lucide-react'
import { Container } from '../components/ui/Container'
import { SectionTitle } from '../components/ui/SectionTitle'
import { Badge } from '../components/ui/Badge'
import { DishModal } from '../components/menu/DishModal'
import { dishes, categoryLabels } from '../data/dishes'
import type { Category } from '../data/dishes'

const categories: { key: 'todas' | Category; label: string }[] = [
  { key: 'todas', label: 'Todos' },
  { key: 'entradas', label: categoryLabels.entradas },
  { key: 'sopas', label: categoryLabels.sopas },
  { key: 'fondos', label: categoryLabels.fondos },
  { key: 'postres', label: categoryLabels.postres },
  { key: 'bebidas', label: categoryLabels.bebidas },
]

export function Menu() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [category, setCategory] = useState<'todas' | Category>('todas')
  const [query, setQuery] = useState('')

  const activeId = searchParams.get('plato')
  const activeDish = useMemo(() => dishes.find((d) => d.id === activeId) ?? null, [activeId])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return dishes.filter((d) => {
      const matchCategory = category === 'todas' || d.category === category
      const matchQuery =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q) ||
        d.tags.some((t) => t.toLowerCase().includes(q))
      return matchCategory && matchQuery
    })
  }, [category, query])

  const openDish = (id: string) => {
    setSearchParams({ plato: id }, { replace: false })
  }
  const closeDish = () => {
    setSearchParams({}, { replace: true })
  }

  // ensure modal dish is visible on load
  useEffect(() => {
    if (activeDish) setCategory('todas')
  }, [activeId, activeDish])

  return (
    <>
      <Helmet>
        <title>Menú | Munay Sazón</title>
        <meta
          name="description"
          content="Explora nuestro menú de comida cusqueña: entradas, sopas, platos de fondo, postres y bebidas tradicionales."
        />
      </Helmet>

      <section className="relative overflow-hidden bg-carbon pt-32 pb-16 text-crema sm:pt-40 sm:pb-20">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80"
            alt="Mesa con platos de comida tradicional"
            className="h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-carbon/60 to-carbon" />
        </div>
        <Container className="relative">
          <SectionTitle
            eyebrow="Nuestra carta"
            title="Sabores que saben a Cusco"
            description="Platos preparados con insumos locales, recetas de siempre y el cariño de nuestra tierra."
            light
          />
        </Container>
      </section>

      <section className="pattern-chakana bg-hueso py-14 sm:py-20">
        <Container>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => {
                const active = c.key === category
                return (
                  <button
                    key={c.key}
                    type="button"
                    onClick={() => setCategory(c.key)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      active
                        ? 'bg-terracota text-crema shadow-sm'
                        : 'bg-white text-carbon ring-1 ring-carbon/10 hover:bg-crema'
                    }`}
                  >
                    {c.label}
                  </button>
                )
              })}
            </div>

            <label className="relative block w-full max-w-sm">
              <span className="sr-only">Buscar plato</span>
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-carbon/40" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar plato o ingrediente..."
                className="w-full rounded-full border border-carbon/10 bg-white py-2.5 pl-10 pr-10 text-sm text-carbon placeholder:text-carbon/40 outline-none transition focus:border-terracota/40 focus:ring-2 focus:ring-terracota/10"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-carbon/40 hover:text-carbon"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </label>
          </div>

          <p className="mt-6 text-sm text-carbon-soft">
            Mostrando <span className="font-semibold text-carbon">{filtered.length}</span>{' '}
            {filtered.length === 1 ? 'plato' : 'platos'}
          </p>

          {filtered.length === 0 ? (
            <div className="mt-10 rounded-2xl bg-white p-10 text-center ring-1 ring-carbon/5">
              <p className="font-display text-2xl font-semibold text-carbon">No encontramos platos</p>
              <p className="mt-2 text-sm text-carbon-soft">Prueba con otra categoría o busca con otro término.</p>
              <button
                type="button"
                onClick={() => { setCategory('todas'); setQuery('') }}
                className="mt-4 text-sm font-semibold text-terracota underline underline-offset-4"
              >
                Limpiar filtros
              </button>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((dish) => (
                <article
                  key={dish.id}
                  className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-lg"
                >
                  <button
                    type="button"
                    onClick={() => openDish(dish.id)}
                    className="relative block overflow-hidden text-left"
                    aria-label={`Ver detalle de ${dish.name}`}
                  >
                    <img
                      src={dish.image}
                      alt={dish.name}
                      loading="lazy"
                      className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-carbon/70 px-2.5 py-1 text-[11px] font-medium text-crema backdrop-blur">
                      {categoryLabels[dish.category]}
                    </span>
                  </button>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-2xl font-semibold leading-tight text-carbon">
                        <button type="button" onClick={() => openDish(dish.id)} className="text-left hover:text-terracota">
                          {dish.name}
                        </button>
                      </h3>
                      <span className="shrink-0 font-display text-xl font-semibold text-terracota">S/ {dish.price}</span>
                    </div>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-carbon-soft">{dish.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {dish.tags.map((tag) => (
                        <Badge key={tag} tag={tag} />
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </Container>
      </section>

      {activeDish && <DishModal dish={activeDish} onClose={closeDish} />}
    </>
  )
}
