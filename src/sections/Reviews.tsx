import { ArrowUpRight, Star } from 'lucide-react'
import Reveal from '../components/Reveal'
import { SALON } from '../lib/content'

export default function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-20 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <Reveal>
          <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            Нам доверяют питомцы
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            «Пижон» — молодой салон, и каждый отзыв для нас на вес золота. Почитайте, что пишут
            владельцы, на картах и в каталогах.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {SALON.ratings.map((r, i) => (
            <Reveal key={r.source} delay={i * 100}>
              <a
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full items-center justify-between gap-4 rounded-3xl border border-border bg-card p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:p-8"
              >
                <div>
                  <p className="text-sm font-extrabold uppercase tracking-wider text-muted-foreground">
                    {r.source}
                  </p>
                  <p className="mt-2 flex items-center gap-2">
                    <span className="font-display text-4xl font-semibold text-foreground">
                      {r.value}
                    </span>
                    <Star className="h-6 w-6 fill-accent text-accent" aria-hidden="true" />
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">{r.detail}</p>
                </div>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground transition-all duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={150}>
          <p className="mt-8 rounded-3xl bg-secondary px-6 py-5 text-[15px] font-semibold text-secondary-foreground paw-pattern md:px-8">
            Были у нас в гостях? Расскажите о визите на 2ГИС — так другие хвосты тоже найдут дорогу
            к нам.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
