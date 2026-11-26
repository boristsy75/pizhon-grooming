import { CalendarCheck, HeartHandshake, Scissors, Sparkles } from 'lucide-react'
import Reveal from '../components/Reveal'
import { STEPS } from '../lib/content'

const ICONS = [CalendarCheck, HeartHandshake, Scissors, Sparkles]

export default function Process() {
  return (
    <section id="process" className="scroll-mt-20 bg-pine py-16 text-cream lg:py-24 paw-pattern-light">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <Reveal>
          <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            Как проходит визит
          </h2>
          <p className="mt-4 max-w-2xl text-cream/70">
            Мы молодой салон, поэтому каждому гостю достаётся максимум внимания — от звонка до
            финального «пока-пока».
          </p>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <ol className="grid gap-4 sm:grid-cols-2">
            {STEPS.map((step, i) => {
              const Icon = ICONS[i]
              return (
                <Reveal key={step.title} delay={(i % 2) * 100}>
                  <li className="flex h-full flex-col rounded-3xl bg-cream/[0.07] p-6 backdrop-blur-sm transition-colors duration-200 hover:bg-cream/[0.11]">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-lg font-extrabold">
                      <span className="mr-2 text-cream/40">0{i + 1}</span>
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-cream/70">{step.text}</p>
                  </li>
                </Reveal>
              )
            })}
          </ol>

          <Reveal delay={150}>
            <div className="grid gap-5">
              <img
                src="/images/grooming-process.jpg"
                alt="Грумер салона Пижон стрижёт йоркширского терьера"
                className="aspect-[3/2] w-full rounded-3xl border-4 border-cream/15 object-cover shadow-xl"
                loading="lazy"
              />
              <img
                src="/images/bath-corgi.jpg"
                alt="Корги во время купания с пеной в салоне Пижон"
                className="aspect-[3/2] w-full rounded-3xl border-4 border-cream/15 object-cover shadow-xl"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <ul className="mt-12 grid gap-x-8 gap-y-4 border-t border-cream/15 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              'Один мастер — один питомец',
              'Без седации и стресса',
              'Профессиональная косметика',
              'Инструменты обрабатываются после каждого гостя',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[15px] font-semibold">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
