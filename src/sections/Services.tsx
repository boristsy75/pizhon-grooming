import { Check, Scissors } from 'lucide-react'
import Reveal from '../components/Reveal'
import { COMPLEX_INCLUDES, SERVICES } from '../lib/content'

export default function Services() {
  return (
    <section id="services" className="scroll-mt-20 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Scissors className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              Услуги и цены
            </h2>
          </div>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Специализируемся на маленьких и средних породах. Точную стоимость для вашего питомца
            подскажем по телефону — она зависит от состояния шерсти.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title + s.price} delay={(i % 3) * 90}>
              <article className="group relative flex h-full flex-col rounded-3xl border border-border bg-card p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
                {s.tag && (
                  <span className="absolute -top-3 right-5 rotate-3 rounded-full bg-accent px-3 py-1 text-xs font-extrabold text-accent-foreground shadow-sm">
                    {s.tag}
                  </span>
                )}
                <h3 className="pr-8 text-lg font-extrabold leading-snug">{s.title}</h3>
                {s.note && <p className="mt-1.5 text-sm text-muted-foreground">{s.note}</p>}
                <p className="mt-auto pt-5 font-display text-2xl font-semibold text-primary">
                  {s.price}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-8 rounded-3xl bg-secondary p-6 md:p-8 paw-pattern">
            <h3 className="font-display text-lg font-semibold">Что входит в комплексную стрижку</h3>
            <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
              {COMPLEX_INCLUDES.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-primary"
                    strokeWidth={3}
                    aria-hidden="true"
                  />
                  <span className="text-[15px] font-semibold">{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-muted-foreground">
              Цены ориентировочные и не являются публичной офертой — уточняйте стоимость по
              телефону.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
