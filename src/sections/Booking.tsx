import { useState, type FormEvent } from 'react'
import { CheckCircle2, Phone } from 'lucide-react'
import Reveal from '../components/Reveal'
import { SALON, SERVICES } from '../lib/content'

type FormState = {
  name: string
  phone: string
  pet: string
  service: string
  comment: string
}

type Errors = Partial<Record<'name' | 'phone' | 'service', string>>

const initialForm: FormState = { name: '', phone: '', pet: '', service: '', comment: '' }

const PHONE_RE = /^(\+7|8)?[\s\-]?\(?\d{3}\)?[\s\-]?\d{3}[\s\-]?\d{2}[\s\-]?\d{2}$/

const inputClass =
  'w-full rounded-2xl border border-input bg-card px-4 py-3 text-base outline-none transition-shadow duration-200 placeholder:text-muted-foreground/70 focus-visible:ring-2 focus-visible:ring-ring'

export default function Booking() {
  const [form, setForm] = useState<FormState>(initialForm)
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const set = (field: keyof FormState) => (value: string) => {
    setForm((f) => ({ ...f, [field]: value }))
    setErrors((e) => ({ ...e, [field]: undefined }))
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const next: Errors = {}
    if (form.name.trim().length < 2) next.name = 'Подскажите, как к вам обращаться'
    if (!PHONE_RE.test(form.phone.trim())) next.phone = 'Похоже, в номере не хватает цифр'
    if (!form.service) next.service = 'Выберите услугу'
    setErrors(next)
    if (Object.keys(next).length > 0) return
    setSent(true)
  }

  return (
    <section id="booking" className="scroll-mt-20 bg-secondary py-16 lg:py-24 paw-pattern">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 md:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <Reveal>
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              Записаться на груминг
            </h2>
            <p className="mt-4 max-w-md text-muted-foreground">
              Оставьте заявку — и мы перезвоним, чтобы согласовать время. Хотите быстрее? Позвоните
              сразу:
            </p>
            <a
              href={SALON.phoneHref}
              className="mt-5 inline-flex items-center gap-3 rounded-full bg-card px-6 py-3.5 text-lg font-extrabold shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </span>
              {SALON.phoneDisplay}
            </a>
            <p className="mt-4 text-sm text-muted-foreground">
              {SALON.hours[0].days}: {SALON.hours[0].time} · воскресенье — выходной
            </p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="rounded-3xl border border-border bg-card p-6 shadow-lg md:p-8">
            {sent ? (
              <div className="flex flex-col items-center py-8 text-center" role="status">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                  <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                </span>
                <h3 className="font-display mt-5 text-xl font-semibold">Заявка отправлена!</h3>
                <p className="mt-3 max-w-sm text-muted-foreground">
                  Спасибо, {form.name.trim()}! Мы свяжемся с вами по номеру {form.phone.trim()},
                  чтобы подтвердить запись{form.pet.trim() ? ` для питомца (${form.pet.trim()})` : ''}.
                </p>
                <p className="mt-4 text-sm text-muted-foreground">
                  Если нужно срочно — звоните:{' '}
                  <a href={SALON.phoneHref} className="font-extrabold text-primary underline-offset-2 hover:underline">
                    {SALON.phoneDisplay}
                  </a>
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setForm(initialForm)
                    setSent(false)
                  }}
                  className="mt-6 rounded-full border-2 border-foreground/15 px-6 py-2.5 text-sm font-extrabold transition-colors duration-200 hover:border-foreground/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  Отправить ещё одну заявку
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="bk-name" className="mb-1.5 block text-sm font-extrabold">
                      Ваше имя *
                    </label>
                    <input
                      id="bk-name"
                      type="text"
                      autoComplete="name"
                      placeholder="Например, Анна"
                      value={form.name}
                      onChange={(e) => set('name')(e.target.value)}
                      className={inputClass}
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'bk-name-err' : undefined}
                    />
                    {errors.name && (
                      <p id="bk-name-err" className="mt-1.5 text-sm font-bold text-destructive">
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="bk-phone" className="mb-1.5 block text-sm font-extrabold">
                      Телефон *
                    </label>
                    <input
                      id="bk-phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+7 9__ ___-__-__"
                      value={form.phone}
                      onChange={(e) => set('phone')(e.target.value)}
                      className={inputClass}
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? 'bk-phone-err' : undefined}
                    />
                    {errors.phone && (
                      <p id="bk-phone-err" className="mt-1.5 text-sm font-bold text-destructive">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="bk-pet" className="mb-1.5 block text-sm font-extrabold">
                      Кто ваш питомец?
                    </label>
                    <input
                      id="bk-pet"
                      type="text"
                      placeholder="Порода и кличка"
                      value={form.pet}
                      onChange={(e) => set('pet')(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="bk-service" className="mb-1.5 block text-sm font-extrabold">
                      Услуга *
                    </label>
                    <select
                      id="bk-service"
                      value={form.service}
                      onChange={(e) => set('service')(e.target.value)}
                      className={`${inputClass} ${form.service ? '' : 'text-muted-foreground/70'}`}
                      aria-invalid={!!errors.service}
                      aria-describedby={errors.service ? 'bk-service-err' : undefined}
                    >
                      <option value="" disabled>
                        Выберите услугу
                      </option>
                      {SERVICES.map((s) => (
                        <option key={s.title + s.price} value={`${s.title} (${s.note ?? s.price})`}>
                          {s.title}
                          {s.note ? ` — ${s.note}` : ''}
                        </option>
                      ))}
                      <option value="Другое / нужна консультация">Другое / нужна консультация</option>
                    </select>
                    {errors.service && (
                      <p id="bk-service-err" className="mt-1.5 text-sm font-bold text-destructive">
                        {errors.service}
                      </p>
                    )}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="bk-comment" className="mb-1.5 block text-sm font-extrabold">
                      Комментарий
                    </label>
                    <textarea
                      id="bk-comment"
                      rows={3}
                      placeholder="Особенности характера, удобные дни, пожелания к стрижке…"
                      value={form.comment}
                      onChange={(e) => set('comment')(e.target.value)}
                      className={`${inputClass} resize-none`}
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="mt-6 w-full rounded-full bg-primary px-7 py-4 text-base font-extrabold text-primary-foreground shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  Отправить заявку
                </button>
                <p className="mt-3 text-center text-xs text-muted-foreground">
                  Нажимая кнопку, вы соглашаетесь на обратный звонок от салона.
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
