interface PageHeroProps {
  title: string
  subtitle?: string
}

export default function PageHero({ title, subtitle }: PageHeroProps) {
  return (
    <section className="bg-primary-50 dark:bg-surface-dark bg-grain">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-semibold text-ink dark:text-primary-50 sm:text-4xl">{title}</h1>
        {subtitle && <p className="mt-3 max-w-2xl text-base text-muted dark:text-primary-100/70">{subtitle}</p>}
      </div>
    </section>
  )
}
