import { useState } from 'react'
import { TabNav } from './components/TabNav.jsx'
import { IPv4Basico } from './pages/IPv4Basico.jsx'
import { IPv4Ejercicios } from './pages/IPv4Ejercicios.jsx'
import { CalculadoraSubneteo } from './pages/CalculadoraSubneteo.jsx'
import { IPv6Taller } from './pages/IPv6Taller.jsx'

function renderTab(id) {
  switch (id) {
    case 'ipv4':
      return <IPv4Basico />
    case 'ejercicios':
      return <IPv4Ejercicios />
    case 'calc':
      return <CalculadoraSubneteo />
    case 'ipv6':
      return <IPv6Taller />
    default:
      return <IPv4Basico />
  }
}

export default function App() {
  const [tab, setTab] = useState('ipv4')

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header__inner">
          <div>
            <p className="eyebrow">Redes de datos — taller</p>
            <h1 className="app-title">IPv4 e IPv6</h1>
            <p className="app-subtitle">
              Resumen conceptual, ejercicios de subneteo sobre 10.0.0.0/8, calculadora FLSM y sección IPv6 con
              galería de evidencias.
            </p>
          </div>
        </div>
      </header>

      <main className="app-main">
        <TabNav active={tab} onChange={setTab} />
        <div className="app-panel">{renderTab(tab)}</div>
      </main>

      <footer className="app-footer">
        <p>Edison Esneider Trejos Páez</p>
      </footer>
    </div>
  )
}
