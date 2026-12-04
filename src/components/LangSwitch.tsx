import { locale, LOCALE_LABELS, LOCALES, localePath, t } from '../content'

/** Links to the same page in each language. Switching reloads the page in the new language. */
export function LangSwitch({ className }: { className?: string }) {
  const href = (l: (typeof LOCALES)[number]) => `${import.meta.env.BASE_URL}${localePath(l)}${window.location.hash}`
  return (
    <nav className={`lang${className ? ` ${className}` : ''}`} aria-label={t.nav.language}>
      {LOCALES.map((l) => (
        <a
          key={l}
          href={href(l)}
          hrefLang={l}
          lang={l}
          aria-current={l === locale ? 'true' : undefined}
          aria-label={LOCALE_LABELS[l].name}
          onClick={(e) => {
            // Keep the current scroll target (hash) when switching.
            e.currentTarget.href = href(l)
          }}
        >
          {LOCALE_LABELS[l].short}
        </a>
      ))}
    </nav>
  )
}
