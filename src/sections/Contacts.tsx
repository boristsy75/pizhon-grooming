import { Clock, MapPin, Phone, Route } from 'lucide-react'
import Reveal from '../components/Reveal'
import { SALON } from '../lib/content'

export default function Contacts() {
  return (
    <section id="contacts" className="scroll-mt-20 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <Reveal>
          <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            Ждём вас в гости
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          <Reveal>
            <div className="flex h-full flex-col rounded-3xl border border-border bg-card p-6 shadow-sm md:p-8">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-extrabold">Адрес</h3>
              <p className="mt-2 text-muted-foreground">
                {SALON.city}, {SALON.address}
                <br />
                <span className="text-sm">{SALON.addressNote}</span>
              </p>
              <a
                href={SALON.gisUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-extrabold text-primary underline-offset-4 transition-colors duration-200 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
              >
                <Route className="h-4 w-4" aria-hidden="true" />
                Построить маршрут в 2ГИС
              </a>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="flex h-full flex-col rounded-3xl border border-border bg-card p-6 shadow-sm md:p-8">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-extrabold">Часы работы</h3>
              <ul className="mt-2 space-y-1.5">
                {SALON.hours.map((h) => (
                  <li key={h.days} className="flex items-baseline justify-between gap-4 text-muted-foreground">
                    <span>{h.days}</span>
                    <span className="shrink-0 font-extrabold text-foreground">{h.time}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-auto pt-5 text-sm text-muted-foreground">
                Запись на удобное время — по телефону или через форму выше.
              </p>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="flex h-full flex-col rounded-3xl bg-pine p-6 text-cream shadow-sm md:p-8 paw-pattern-light">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-extrabold">Телефон</h3>
              <a
                href={SALON.phoneHref}
                className="mt-2 font-display text-xl font-semibold tracking-tight transition-colors duration-200 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
              >
                {SALON.phoneDisplay}
              </a>
              <p className="mt-2 text-sm text-cream/70">
                Подскажем по ценам, подберём мастера и удобное время.
              </p>
              <a
                href="#booking"
                className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-extrabold text-primary-foreground transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 self-start mt-6"
              >
                Оставить заявку
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
