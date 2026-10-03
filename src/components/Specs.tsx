export type SpecList = readonly (readonly string[])[]

/** Term/value pairs from content.ts, e.g. [['Form', 'Lyophilized powder…'], …]. */
export function Specs({ items }: { items: SpecList }) {
  return (
    <dl className="specs">
      {items.map(([term, value]) => (
        <div key={term}>
          <dt>{term}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}
