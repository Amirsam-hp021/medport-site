import { t } from '../content'

/** Shown instead of the 3D canvas when WebGL is unavailable. */
export function StaticBox() {
  return (
    <div className="static-box">
      <img src="/textures/500_front.jpg" width={900} height={663} alt={t.fallbackAlt} decoding="async" />
    </div>
  )
}
