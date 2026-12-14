import { motion } from 'framer-motion'
import { ChevronDown, MapPin } from 'lucide-react'
import { Container } from '../ui/Container'
import { Button } from '../ui/Button'
import { site } from '../../data/site'

export function Hero() {
  return (
    <section className="relative flex min-h-[92vh] items-end overflow-hidden bg-carbon text-crema">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=1800&q=80"
          alt="Vista de los Andes cusqueños al atardecer"
          className="h-full w-full object-cover"
          fetchPriority="high"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-carbon/85 via-carbon/60 to-carbon/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/20 to-transparent" />
      </div>

      <Container className="relative pb-16 pt-32 sm:pb-24 sm:pt-40">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-ocre-light"
          >
            <span className="h-px w-8 bg-ocre-light/70" />
            Cocina de altura
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-5 font-display text-5xl font-semibold leading-[0.95] tracking-tight text-crema sm:text-6xl lg:text-7xl"
          >
            El sabor auténtico
            <span className="mt-2 block italic text-ocre-light">del Cusco</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-crema/85 sm:text-lg"
          >
            En <span className="font-semibold text-crema">{site.name}</span> celebramos la cocina cusqueña con
            recetas de siempre, insumos del valle y el cariño de nuestra tierra.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Button to="/contacto" variant="secondary" size="lg">
              Reservar mesa
            </Button>
            <Button to="/menu" variant="outline" size="lg">
              Ver el menú
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-10 flex items-center gap-2 text-sm text-crema/70"
          >
            <MapPin className="h-4 w-4 text-ocre-light" aria-hidden="true" />
            <span>{site.addressShort} · Centro Histórico</span>
          </motion.div>
        </div>
      </Container>

      <a
        href="#destacados"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-crema/60 transition-colors hover:text-ocre-light sm:inline-flex"
        aria-label="Bajar a destacados"
      >
        <span className="text-[11px] uppercase tracking-[0.25em]">Descubre</span>
        <ChevronDown className="h-5 w-5 animate-bounce" />
      </a>
    </section>
  )
}
