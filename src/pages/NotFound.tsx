import { Helmet } from 'react-helmet-async'
import { Container } from '../components/ui/Container'
import { Button } from '../components/ui/Button'

export function NotFound() {
  return (
    <>
      <Helmet>
        <title>Página no encontrada | Munay Sazón</title>
      </Helmet>
      <section className="pattern-chakana flex min-h-[70vh] items-center bg-hueso pt-28 pb-16">
        <Container>
          <div className="mx-auto max-w-xl text-center">
            <p className="font-display text-8xl font-bold text-terracota/20">404</p>
            <h1 className="mt-2 font-display text-4xl font-semibold text-carbon sm:text-5xl">Esta página no existe</h1>
            <p className="mt-4 text-base leading-relaxed text-carbon-soft">
              Parece que te perdiste entre las calles del Cusco. Pero no te preocupes, nuestra mesa te espera.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button to="/" variant="primary" size="lg">Volver al inicio</Button>
              <Button to="/menu" variant="ghost" size="lg" className="ring-1 ring-carbon/15">Ver el menú</Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
