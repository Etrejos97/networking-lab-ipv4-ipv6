import { useEffect, useMemo, useState } from 'react'

const IMAGE_EXT = new Set(['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg'])
const VIDEO_EXT = new Set(['mp4', 'webm', 'ogg', 'ogv'])

function kindFromName(name) {
  const ext = String(name).split('.').pop().toLowerCase()
  if (VIDEO_EXT.has(ext)) return 'video'
  if (IMAGE_EXT.has(ext)) return 'image'
  return 'file'
}

/** Galería de evidencias según `public/evidencias/manifest.json`. */
export function EvidenceGallery({ folder, title = 'Evidencias' }) {
  const [items, setItems] = useState(null)
  const [loadError, setLoadError] = useState(null)

  useEffect(() => {
    let cancelled = false

    fetch(`/evidencias/manifest.json`)
      .then((r) => {
        if (!r.ok) throw new Error('missing')
        return r.json()
      })
      .then((data) => {
        if (cancelled) return
        const list = Array.isArray(data?.[folder]) ? data[folder] : []
        setItems(list)
      })
      .catch(() => {
        if (cancelled) return
        setLoadError('No se pudo cargar el índice de evidencias.')
        setItems([])
      })

    return () => {
      cancelled = true
    }
  }, [folder])

  const urls = useMemo(() => {
    if (!items) return []
    return items.map((name) => ({
      name,
      url: `/evidencias/${folder}/${encodeURIComponent(name)}`,
      kind: kindFromName(name),
    }))
  }, [items, folder])

  return (
    <section className="evidence-panel" aria-labelledby={`evidence-${folder}`}>
      <h3 id={`evidence-${folder}`} className="evidence-panel__title">
        {title}
      </h3>
      <p className="evidence-panel__hint">
        Capturas y material multimedia asociado a este apartado del informe.
      </p>

      {loadError && (
        <p className="evidence-panel__warn" role="status">
          {loadError}
        </p>
      )}

      {!items && !loadError && <p className="muted">Cargando…</p>}

      {items && items.length === 0 && (
        <div className="evidence-empty" role="status">
          <p className="evidence-empty__title">Sin evidencias en esta sección</p>
          <p className="evidence-empty__text">
            No hay entradas registradas para esta categoría.
          </p>
        </div>
      )}

      {urls.length > 0 && (
        <ul className="evidence-grid">
          {urls.map((item) => (
            <li key={item.name} className="evidence-card">
              <p className="evidence-card__name">{item.name}</p>
              {item.kind === 'image' && (
                <a href={item.url} target="_blank" rel="noreferrer" className="evidence-card__media">
                  <img src={item.url} alt={item.name} loading="lazy" />
                </a>
              )}
              {item.kind === 'video' && (
                <video className="evidence-card__media" controls preload="metadata" src={item.url}>
                  No se puede reproducir este recurso en el navegador actual.
                </video>
              )}
              {item.kind === 'file' && (
                <a className="link" href={item.url} target="_blank" rel="noreferrer">
                  Abrir archivo
                </a>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
