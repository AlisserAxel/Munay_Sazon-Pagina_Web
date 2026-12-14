import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { MessageCircle, Send, CheckCircle2 } from 'lucide-react'
import { site } from '../../data/site'
import { Button } from '../ui/Button'

const schema = z.object({
  name: z.string().min(2, 'Ingresa tu nombre completo.'),
  phone: z.string().min(7, 'Ingresa un teléfono válido.'),
  email: z.string().email('Ingresa un correo válido.').or(z.literal('')).optional(),
  date: z.string().optional(),
  time: z.string().optional(),
  people: z
    .string()
    .optional()
    .refine((v) => !v || (Number(v) >= 1 && Number(v) <= 30), 'Ingresa un número entre 1 y 30.'),
  message: z.string().min(10, 'Cuéntanos un poco más (mínimo 10 caracteres).'),
})

type FormValues = z.infer<typeof schema>

const inputBase =
  'w-full rounded-xl border border-carbon/15 bg-white px-4 py-3 text-sm text-carbon placeholder:text-carbon/35 outline-none transition focus:border-terracota/50 focus:ring-2 focus:ring-terracota/10'
const labelBase = 'mb-1.5 block text-sm font-medium text-carbon'
const errorBase = 'mt-1 text-xs text-red-700'

export function ContactForm() {
  const [sent, setSent] = useState<FormValues | null>(null)
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', phone: '', email: '', date: '', time: '', people: '', message: '' },
  })

  const buildWhatsAppUrl = (data: FormValues) => {
    const lines = [
      `Hola ${site.name}, quisiera hacer una consulta/reserva:`,
      `• Nombre: ${data.name}`,
      `• Teléfono: ${data.phone}`,
      data.email ? `• Correo: ${data.email}` : null,
      data.date ? `• Fecha: ${data.date}` : null,
      data.time ? `• Hora: ${data.time}` : null,
      data.people ? `• Personas: ${data.people}` : null,
      `• Mensaje: ${data.message}`,
    ].filter(Boolean)
    return `https://wa.me/${site.phoneClean}?text=${encodeURIComponent(lines.join('\n'))}`
  }

  const onSubmit = async (data: FormValues) => {
    // Frontend-only: simulate send and keep a local copy.
    await new Promise((r) => setTimeout(r, 400))
    const prev = JSON.parse(localStorage.getItem('munay-contact') || '[]')
    localStorage.setItem('munay-contact', JSON.stringify([{ ...data, createdAt: new Date().toISOString() }, ...prev].slice(0, 20)))
    setSent(data)
    reset()
  }

  if (sent) {
    return (
      <div className="rounded-2xl bg-white p-8 ring-1 ring-carbon/5">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-display text-2xl font-semibold text-carbon">¡Mensaje listo!</h3>
            <p className="mt-2 text-sm leading-relaxed text-carbon-soft">
              Gracias, <span className="font-medium text-carbon">{sent.name}</span>. Recibimos tu mensaje en este
              navegador. Para confirmar tu reserva más rápido, envíanos el detalle por WhatsApp.
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-xl bg-crema p-4 text-sm text-carbon-soft">
          <p className="font-medium text-carbon">Resumen</p>
          <ul className="mt-2 space-y-1">
            <li><span className="text-carbon/60">Teléfono:</span> {sent.phone}</li>
            {sent.date && <li><span className="text-carbon/60">Fecha:</span> {sent.date}</li>}
            {sent.time && <li><span className="text-carbon/60">Hora:</span> {sent.time}</li>}
            {sent.people && <li><span className="text-carbon/60">Personas:</span> {sent.people}</li>}
            <li><span className="text-carbon/60">Mensaje:</span> {sent.message}</li>
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={buildWhatsAppUrl(sent)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition hover:brightness-95"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Confirmar por WhatsApp
          </a>
          <Button type="button" variant="ghost" className="ring-1 ring-carbon/15" onClick={() => setSent(null)}>
            Enviar otro mensaje
          </Button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="rounded-2xl bg-white p-6 ring-1 ring-carbon/5 sm:p-8" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="name" className={labelBase}>Nombre completo *</label>
          <input id="name" autoComplete="name" className={inputBase} placeholder="Tu nombre" {...register('name')} />
          {errors.name && <p className={errorBase}>{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="phone" className={labelBase}>Teléfono / WhatsApp *</label>
          <input id="phone" autoComplete="tel" className={inputBase} placeholder="+51 984 123 456" {...register('phone')} />
          {errors.phone && <p className={errorBase}>{errors.phone.message}</p>}
        </div>

        <div>
          <label htmlFor="email" className={labelBase}>Correo (opcional)</label>
          <input id="email" type="email" autoComplete="email" className={inputBase} placeholder="tucorreo@ejemplo.com" {...register('email')} />
          {errors.email && <p className={errorBase}>{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="date" className={labelBase}>Fecha deseada</label>
          <input id="date" type="date" className={inputBase} {...register('date')} />
        </div>

        <div>
          <label htmlFor="time" className={labelBase}>Hora</label>
          <input id="time" type="time" className={inputBase} {...register('time')} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="people" className={labelBase}>Número de personas</label>
          <input id="people" type="number" min={1} max={30} className={inputBase} placeholder="2" {...register('people')} />
          {errors.people && <p className={errorBase}>{errors.people.message}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className={labelBase}>Mensaje / pedido especial *</label>
          <textarea
            id="message"
            rows={5}
            className={inputBase}
            placeholder="Cuéntanos si celebras algo especial, tienes alguna preferencia o quieres reservar..."
            {...register('message')}
          />
          {errors.message && <p className={errorBase}>{errors.message.message}</p>}
        </div>
      </div>

      <p className="mt-5 text-xs leading-relaxed text-carbon-soft">
        * Campos obligatorios. Este formulario es de demostración (frontend): al enviar, guardamos el mensaje en tu
        navegador y podrás confirmarlo por WhatsApp.
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Button type="submit" variant="primary" size="lg" disabled={isSubmitting}>
          <Send className="h-4 w-4" aria-hidden="true" />
          {isSubmitting ? 'Enviando...' : 'Enviar mensaje'}
        </Button>
        <a
          href={buildWhatsAppUrl(getValues())}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-terracota underline underline-offset-4 hover:text-terracota-dark"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          O escríbenos directo por WhatsApp
        </a>
      </div>
    </form>
  )
}
