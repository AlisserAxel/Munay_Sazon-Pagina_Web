import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Container } from '../ui/Container'
import { SectionTitle } from '../ui/SectionTitle'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { featuredDishes } from '../../data/dishes'

export function FeaturedDishes() {
  return (
    <section id="destacados" className="pattern-chakana bg-hueso py-20 sm:py-28">
      <Container>
        <div className="flex flex-col items-end justify-between gap-8 md:flex-row md:items-end">
          <SectionTitle
            eyebrow="Nuestra cocina"
            title="Platos que cuentan historias"
            description="Recetas cusqueñas preparadas con insumos del valle y la sazón de casa."
            align="left"
          />
          <Button to="/menu" variant="ghost" className="shrink-0">
            Ver todo el menú <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredDishes.map((dish, i) => (
            <motion.article
              key={dish.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-lg"
            >
              <Link to={`/menu?plato=${dish.id}`} className="relative block overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  loading="lazy"
                  className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                  {dish.tags.slice(0, 1).map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-carbon/70 px-2.5 py-1 text-[11px] font-medium text-crema backdrop-blur"
                    >
                      {t === 'recomendado' ? '★ Recomendado' : t === 'picante' ? '🌶 Picante' : t}
                    </span>
                  ))}
                </div>
              </Link>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-2xl font-semibold leading-tight text-carbon">
                    <Link to={`/menu?plato=${dish.id}`} className="hover:text-terracota">
                      {dish.name}
                    </Link>
                  </h3>
                  <span className="shrink-0 font-display text-xl font-semibold text-terracota">
                    S/ {dish.price}
                  </span>
                </div>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-carbon-soft">
                  {dish.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {dish.tags.map((tag) => (
                    <Badge key={tag} tag={tag} />
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  )
}
