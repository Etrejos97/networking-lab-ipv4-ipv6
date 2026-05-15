const TABS = [
  { id: 'ipv4', label: 'IPv4 básico', sub: 'Conceptos y aplicación' },
  { id: 'ejercicios', label: 'Ejercicios IPv4', sub: 'Subneteo 10.0.0.0/8' },
  { id: 'calc', label: 'Calculadora', sub: 'Subneteo FLSM' },
  { id: 'ipv6', label: 'IPv6', sub: 'Formato y tipos de dirección' },
]

export function TabNav({ active, onChange }) {
  return (
    <nav className="tab-nav" aria-label="Secciones del taller">
      <div className="tab-nav__grid">
        {TABS.map((t) => {
          const isActive = t.id === active
          return (
            <button
              key={t.id}
              type="button"
              className={`tab-card ${isActive ? 'tab-card--active' : ''}`}
              onClick={() => onChange(t.id)}
              aria-current={isActive ? 'page' : undefined}
            >
              <span className="tab-card__label">{t.label}</span>
              <span className="tab-card__sub">{t.sub}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
