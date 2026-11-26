import { PawPrint } from 'lucide-react'
import { SALON } from '../lib/content'

export default function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-10 text-center md:flex-row md:justify-between md:text-left md:px-6">
        <a href="#top" className="flex items-center gap-2.5" aria-label="Пижон — наверх">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <PawPrint className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="font-display text-base font-semibold">Пижон</span>
        </a>
        <p className="text-sm text-muted-foreground">
          {SALON.city}, {SALON.address} ·{' '}
          <a
            href={SALON.phoneHref}
            className="font-extrabold text-foreground underline-offset-2 transition-colors duration-200 hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
          >
            {SALON.phoneDisplay}
          </a>
        </p>
        <p className="text-sm text-muted-foreground">Сделано с любовью к хвостам</p>
      </div>
    </footer>
  )
}
