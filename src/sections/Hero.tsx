import { MapPin, Star } from 'lucide-react'
import Reveal from '../components/Reveal'
import { SALON } from '../lib/content'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-secondary paw-pattern">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-12 md:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:pb-24 lg:pt-20">
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-secondary-foreground/15 bg-card px-4 py-1.5 text-sm font-extrabold text-secondary-foreground">
              <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
              Салон груминга · {SALON.city}
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="font-display mt-6 text-3xl font-semibold leading-[1.15] tracking-tight sm:text-4xl lg:text-[2.9rem]">
              Ваш питомец уйдёт от нас{' '}
              <span className="relative inline-block text-primary">
                пижоном
                <svg
                  className="absolute -bottom-1.5 left-0 w-full"
                  viewBox="0 0 200 12"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 9C60 3 140 3 197 8"
                    stroke="hsl(43 95% 55%)"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Стрижки, купание и уход за собаками в центре Омска. Работаем бережно, без седации —
              с каждым гостем знакомимся и двигаемся в его темпе.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#booking"
                className="rounded-full bg-primary px-7 py-3.5 text-base font-extrabold text-primary-foreground shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Записаться на стрижку
              </a>
              <a
                href="#services"
                className="rounded-full border-2 border-foreground/15 bg-card px-7 py-3.5 text-base font-extrabold transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Смотреть цены
              </a>
            </div>
          </Reveal>
          <Reveal delay={320}>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
              {SALON.ratings.map((r) => (
                <a
                  key={r.source}
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <span className="flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-sm font-extrabold text-accent-foreground">
                    <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    {r.value}
                  </span>
                  <span className="text-sm font-bold text-muted-foreground transition-colors duration-200 group-hover:text-foreground">
                    {r.source} · {r.detail}
                  </span>
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={200} className="relative">
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div
              className="absolute -left-6 -top-6 h-28 w-28 rounded-full bg-accent/70 md:h-36 md:w-36"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-8 -right-6 h-24 w-24 rounded-full border-[10px] border-primary/25 md:h-32 md:w-32"
              aria-hidden="true"
            />
            <img
              src="/images/hero-spitz.jpg"
              alt="Шпиц после комплексной стрижки в салоне Пижон"
              className="blob-photo relative aspect-[4/5] w-full border-8 border-card object-cover shadow-2xl"
              loading="eager"
            />
            <div
              className="float-soft absolute -right-3 top-6 rounded-2xl bg-card px-4 py-3 shadow-lg md:-right-6"
              style={{ ['--sticker-rotate' as string]: '4deg' }}
            >
              <p className="text-xs font-bold text-muted-foreground">Сегодня в салоне</p>
              <p className="flex items-center gap-1.5 text-sm font-extrabold">
                хвосты виляют
                <Star className="h-3.5 w-3.5 fill-accent text-accent" aria-hidden="true" />
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      <svg
        className="block w-full text-background"
        viewBox="0 0 1440 70"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 70h1440V25C1200 55 900 60 720 40 540 20 240 5 0 35v35z"
          fill="currentColor"
        />
      </svg>
    </section>
  )
}
