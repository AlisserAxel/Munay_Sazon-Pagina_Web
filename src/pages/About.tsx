import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Heart, Leaf, Mountain, Users } from 'lucide-react'
import { Container } from '../components/ui/Container'
import { SectionTitle } from '../components/ui/SectionTitle'
import { Button } from '../components/ui/Button'

const values = [
  {
    icon: Heart,
    title: 'Cocina con cariño',
    description: 'Cada plato se prepara con la dedicación y el amor que caracteriza a la mesa cusqueña.',
  },
  {
    icon: Leaf,
    title: 'Insumos locales',
    description: 'Trabajamos con productores del Valle Sagrado y comunidades andinas para ofrecer lo mejor de nuestra tierra.',
  },
  {
    icon: Mountain,
    title: 'Raíces andinas',
    description: 'Honramos las recetas tradicionales del Cusco y las compartimos con orgullo en cada servicio.',
  },
  {
    icon: Users,
    title: 'Mesa para todos',
    description: 'Creemos en una mesa generosa, donde locales y visitantes se sienten como en casa.',
  },
]

const regions = [
  { name: 'Valle Sagrado', products: 'Maíz gigante, hortalizas frescas, hierbas aromáticas' },
  { name: 'Paruro', products: 'Queso fresco andino y lácteos artesanales' },
  { name: 'Puno y el Altiplano', products: 'Quinua, chuño y papas nativas' },
  { name: 'Urubamba', products: 'Trucha fresca y frutas de valle' },
  { name: 'Cusco ciudad y alrededores', products: 'Hierbas, muña, maíz morado y especias' },
]

export function About() {
  return (
    <>
      <Helmet>
        <title>Nosotros | Munay Sazón</title>
        <meta
          name="description"
          content="Conoce la historia de Munay Sazón, nuestro amor por la cocina cusqueña y los productores locales que hacen posible cada plato."
        />
      </Helmet>

      <section className="relative overflow-hidden bg-carbon pt-32 pb-16 text-crema sm:pt-40 sm:pb-20">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&w=1600&q=80"
            alt="Preparación de comida tradicional"
            className="h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-carbon/60 to-carbon" />
        </div>
        <Container className="relative">
          <SectionTitle
            eyebrow="Nuestra historia"
            title="Cocina cusqueña con alma"
            description="Munay Sazón es un homenaje a la comida de casa, a los sabores de la infancia y a la riqueza de los Andes."
            light
          />
        </Container>
      </section>

      <section className="bg-hueso py-20 sm:py-28">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6 }}
              className="overflow-hidden rounded-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=1200&q=80"
                alt="Plato típico servido con cariño"
                loading="lazy"
                className="h-[420px] w-full object-cover"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-terracota">
                <span className="h-px w-8 bg-terracota/50" />
                Quiénes somos
              </p>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-carbon sm:text-5xl">
                Una receta familiar
                <span className="block italic text-terracota">hecha tradición</span>
              </h2>
              <p className="mt-6 text-base leading-relaxed text-carbon-soft sm:text-lg">
                <strong className="font-semibold text-carbon">Munay</strong> significa "amar" en quechua. Y eso es
                exactamente lo que ponemos en cada plato: amor por nuestra tierra, por sus ingredientes y por la gente
                que se sienta a nuestra mesa.
              </p>
              <p className="mt-4 text-base leading-relaxed text-carbon-soft sm:text-lg">
                Nacimos en el corazón del Cusco con un sueño sencillo: compartir la cocina cusqueña de verdad, esa que
                se cocina a fuego lento, con papas nativas, ajíes del valle y hierbas que perfuman la memoria.
              </p>
              <p className="mt-4 text-base leading-relaxed text-carbon-soft sm:text-lg">
                Aquí celebramos lo nuestro. Desde un chiri uchu festivo hasta una sopa de quinua que reconforta el
                alma, cada receta guarda una historia y un pedacito de Cusco.
              </p>
            </motion.div>
          </div>
        </Container>
      </section>

      <section className="pattern-chakana bg-crema py-20 sm:py-28">
        <Container>
          <SectionTitle
            eyebrow="Lo que nos mueve"
            title="Nuestros valores"
            description="La base de nuestra cocina es simple: respeto por la tradición, amor por el producto y alegría al compartir."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
                className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-terracota/10 text-terracota">
                  <v.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold text-carbon">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-carbon-soft">{v.description}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-andino py-20 text-crema sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <SectionTitle
                eyebrow="Del origen a tu mesa"
                title="Insumos de nuestra tierra"
                description="Creemos en el comercio justo y en el valor de lo local. Por eso trabajamos de la mano con productores de la región."
                align="left"
                light
              />
              <ul className="mt-8 space-y-4">
                {regions.map((r) => (
                  <li key={r.name} className="flex gap-4 border-b border-crema/10 pb-4 last:border-0 last:pb-0">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-ocre-light" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-crema">{r.name}</p>
                      <p className="mt-1 text-sm text-crema/75">{r.products}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1590779033100-9f60a05a013d?auto=format&fit=crop&w=1200&q=80"
                alt="Insumos andinos frescos como maíz y vegetales"
                loading="lazy"
                className="h-[420px] w-full object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-hueso py-20">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-4xl font-semibold text-carbon sm:text-5xl">
              Ven y siéntete como en casa
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-carbon-soft">
              Te esperamos con una mesa servida, un buen plato cusqueño y la calidez de siempre.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button to="/contacto" variant="primary" size="lg">Reservar mesa</Button>
              <Button to="/menu" variant="ghost" size="lg" className="ring-1 ring-carbon/15">Ver el menú</Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
