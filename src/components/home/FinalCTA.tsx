import { Container } from '../ui/Container'
import { Button } from '../ui/Button'

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-carbon py-20 text-crema sm:py-24">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=80"
          alt="Mesa servida con comida andina"
          loading="lazy"
          className="h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-carbon via-carbon/90 to-carbon/70" />
      </div>
      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ocre-light">Te esperamos</p>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-crema sm:text-5xl">
            Ven a probar el verdadero
            <span className="block italic text-ocre-light">sabor de Cusco</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-crema/80 sm:text-lg">
            Reserva tu mesa y disfruta de una experiencia gastronómica cusqueña preparada con cariño y tradición.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button to="/contacto" variant="secondary" size="lg">
              Reservar una mesa
            </Button>
            <Button to="/menu" variant="outline" size="lg">
              Explorar el menú
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}
