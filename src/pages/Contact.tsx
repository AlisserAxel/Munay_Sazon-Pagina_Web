import { Helmet } from 'react-helmet-async'
import { Clock, Mail, MapPin, Phone, ExternalLink } from 'lucide-react'
import { Container } from '../components/ui/Container'
import { SectionTitle } from '../components/ui/SectionTitle'
import { ContactForm } from '../components/forms/ContactForm'
import { site } from '../data/site'

export function Contact() {
  return (
    <>
      <Helmet>
        <title>Contacto | Munay Sazón</title>
        <meta
          name="description"
          content="Reserva tu mesa o escríbenos. Estamos en el Centro Histórico del Cusco. Atención de lunes a domingo."
        />
      </Helmet>

      <section className="relative overflow-hidden bg-carbon pt-32 pb-16 text-crema sm:pt-40 sm:pb-20">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80"
            alt="Interior cálido del restaurante"
            className="h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-carbon/60 to-carbon" />
        </div>
        <Container className="relative">
          <SectionTitle
            eyebrow="Contacto y reservas"
            title="Hablemos, te esperamos"
            description="Reserva tu mesa, consúltanos por un evento o simplemente escríbenos. Estaremos felices de atenderte."
            light
          />
        </Container>
      </section>

      <section className="pattern-chakana bg-hueso py-16 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <div className="rounded-2xl bg-white p-6 ring-1 ring-carbon/5 sm:p-8">
                <h2 className="font-display text-3xl font-semibold text-carbon">Información</h2>
                <p className="mt-2 text-sm leading-relaxed text-carbon-soft">
                  Estamos en el Centro Histórico del Cusco, a pocos pasos de la Plaza de Armas.
                </p>

                <ul className="mt-8 space-y-6">
                  <li className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-terracota/10 text-terracota">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-medium text-carbon">Dirección</p>
                      <p className="mt-1 text-sm text-carbon-soft">{site.address}</p>
                      <a
                        href={site.mapLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-terracota hover:underline"
                      >
                        Ver en el mapa <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </li>

                  <li className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-terracota/10 text-terracota">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-medium text-carbon">Teléfono / WhatsApp</p>
                      <a href={`tel:${site.phoneClean}`} className="mt-1 block text-sm text-carbon-soft hover:text-terracota">
                        {site.phone}
                      </a>
                    </div>
                  </li>

                  <li className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-terracota/10 text-terracota">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-medium text-carbon">Correo</p>
                      <a href={`mailto:${site.email}`} className="mt-1 block text-sm text-carbon-soft hover:text-terracota">
                        {site.email}
                      </a>
                    </div>
                  </li>

                  <li className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-terracota/10 text-terracota">
                      <Clock className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-medium text-carbon">Horarios</p>
                      <div className="mt-1 space-y-1 text-sm text-carbon-soft">
                        {site.hours.map((h) => (
                          <p key={h.days}>
                            <span className="text-carbon/80">{h.days}:</span> {h.time}
                          </p>
                        ))}
                      </div>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="mt-6 overflow-hidden rounded-2xl ring-1 ring-carbon/10">
                <iframe
                  title={`Ubicación de ${site.name} en el mapa`}
                  src={site.mapEmbed}
                  className="h-72 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <div className="lg:col-span-3">
              <div className="mb-6">
                <h2 className="font-display text-3xl font-semibold text-carbon">Envíanos un mensaje</h2>
                <p className="mt-2 text-sm leading-relaxed text-carbon-soft">
                  Completa el formulario y te responderemos lo antes posible. Si es una reserva para hoy, te recomendamos
                  escribirnos por WhatsApp.
                </p>
              </div>
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
