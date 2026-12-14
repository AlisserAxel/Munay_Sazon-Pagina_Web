import { Clock, MapPin, Phone } from 'lucide-react'
import { Container } from '../ui/Container'
import { site } from '../../data/site'

const items = [
  {
    icon: MapPin,
    title: 'Encuéntranos',
    lines: [site.addressShort, 'Centro Histórico, Cusco'],
  },
  {
    icon: Clock,
    title: 'Horarios',
    lines: site.hours.map((h) => `${h.days}: ${h.time}`),
  },
  {
    icon: Phone,
    title: 'Reservas',
    lines: [site.phone, site.email],
  },
]

export function InfoStrip() {
  return (
    <section className="bg-andino py-14 text-crema">
      <Container>
        <div className="grid gap-8 md:grid-cols-3">
          {items.map((item) => (
            <div key={item.title} className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-crema/10 text-ocre-light">
                <item.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-crema">{item.title}</h3>
                <div className="mt-2 space-y-1 text-sm leading-relaxed text-crema/80">
                  {item.lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
