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

/** Compact language picker for phone headers: a native select styled as a small pill. */
export function LangSelect({ className }: { className?: string }) {
  return (
    <label className={`lang-select${className ? ` ${className}` : ''}`}>
      <span className="sr-only">{t.nav.language}</span>
      <select
        value={locale}
        onChange={(e) => {
          const l = e.target.value as (typeof LOCALES)[number]
          window.location.href = `${import.meta.env.BASE_URL}${localePath(l)}${window.location.hash}`
        }}
      >
        {LOCALES.map((l) => (
          <option key={l} value={l} lang={l}>
            {LOCALE_LABELS[l].short}
          </option>
        ))}
      </select>
      <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M7 10l5 5 5-5" />
      </svg>
    </label>
  )
}
