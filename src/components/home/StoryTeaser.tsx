import { motion } from 'framer-motion'
import { Container } from '../ui/Container'
import { Button } from '../ui/Button'

export function StoryTeaser() {
  return (
    <section className="bg-crema py-20 sm:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80"
                alt="Ambiente acogedor del restaurante Munay Sazón"
                loading="lazy"
                className="h-[420px] w-full object-cover sm:h-[520px]"
              />
            </div>
            <div className="absolute -bottom-6 -right-2 rounded-2xl bg-terracota px-8 py-6 text-crema shadow-xl sm:-right-6">
              <p className="font-display text-4xl font-bold leading-none">100%</p>
              <p className="mt-1 text-sm font-medium uppercase tracking-wider text-crema/85">Sazón cusqueña</p>
            </div>
            <div className="absolute -left-4 -top-4 -z-0 hidden h-full w-full rounded-2xl border-2 border-ocre/40 sm:block" aria-hidden="true" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-terracota">
              <span className="h-px w-8 bg-terracota/50" />
              Nuestra historia
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-carbon sm:text-5xl">
              Una mesa con
              <span className="block italic text-terracota">corazón andino</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-carbon-soft sm:text-lg">
              Munay Sazón nace del amor por la cocina cusqueña de toda la vida: la que se prepara con paciencia,
              con productos del valle y con el respeto que merecen nuestras raíces.
            </p>
            <p className="mt-4 text-base leading-relaxed text-carbon-soft sm:text-lg">
              Cada plato que servimos honra a los productores locales, a las recetas de nuestras abuelas y a la
              generosidad de la mesa andina. Aquí no solo vienes a comer: vienes a sentir Cusco.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-6 border-y border-carbon/10 py-6">
              <div>
                <p className="font-display text-3xl font-bold text-terracota">14+</p>
                <p className="mt-1 text-sm text-carbon-soft">Platos típicos</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-terracota">Local</p>
                <p className="mt-1 text-sm text-carbon-soft">Insumos del valle</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-terracota">Cusco</p>
                <p className="mt-1 text-sm text-carbon-soft">En el corazón</p>
              </div>
            </div>

            <div className="mt-8">
              <Button to="/nosotros" variant="primary" size="lg">
                Conoce nuestra historia
              </Button>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
