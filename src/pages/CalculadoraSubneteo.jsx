import { useMemo, useState } from 'react'
import { parseNetworkInput } from '../utils/ipUtils.js'
import { calculateSubnetting } from '../utils/subnetCalculator.js'
import { SectionCard } from '../components/SectionCard.jsx'

export function CalculadoraSubneteo() {
  const [networkRaw, setNetworkRaw] = useState('10.0.0.0/8')
  const [numRaw, setNumRaw] = useState('8')
  const [submitted, setSubmitted] = useState({ networkRaw: '10.0.0.0/8', numRaw: '8' })

  const parsed = useMemo(() => parseNetworkInput(submitted.networkRaw), [submitted.networkRaw])
  const num = useMemo(() => parseInt(String(submitted.numRaw).trim(), 10), [submitted.numRaw])

  const result = useMemo(() => {
    if (!parsed || parsed.error) return null
    if (!Number.isFinite(num)) return null
    return calculateSubnetting({
      networkInt: parsed.networkInt,
      oldPrefix: parsed.prefix,
      numSubnets: num,
      maxList: 96,
    })
  }, [parsed, num])

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted({ networkRaw, numRaw })
  }

  return (
    <div className="page">
      <header className="page__header">
        <h2>Calculadora de subneteo</h2>
        <p className="lead">
          Entrada: dirección de red en notación CIDR (por ejemplo <code>10.0.0.0/8</code>) y número de subredes
          requeridas. Salida: bits prestados, máscara nueva, tamaño de bloque y tabla de subredes.
        </p>
      </header>

      <SectionCard>
        <form className="form" onSubmit={handleSubmit}>
          <div className="form__row">
            <label className="field">
              <span className="field__label">Red base</span>
              <input
                className="input"
                value={networkRaw}
                onChange={(e) => setNetworkRaw(e.target.value)}
                placeholder="10.0.0.0/8 o 192.168.1.0/24"
                autoComplete="off"
              />
            </label>
            <label className="field">
              <span className="field__label">Subredes necesarias</span>
              <input
                className="input"
                inputMode="numeric"
                value={numRaw}
                onChange={(e) => setNumRaw(e.target.value)}
                placeholder="Ej. 4, 8, 64…"
              />
            </label>
            <button className="btn btn--primary" type="submit">
              Calcular
            </button>
          </div>
          <p className="muted small">
            Sin CIDR explícito se aplican prefijos por defecto para rangos privados habituales: <code>10.0.0.0</code> →
            /8; <code>172.16.0.0</code>–<code>172.31.255.255</code> → /12; <code>192.168.0.0</code>–
            <code>192.168.255.255</code> → /24.
          </p>
        </form>
      </SectionCard>

      <SectionCard>
        <h3>Resultado</h3>
        {parsed?.error && <p className="error">{parsed.error}</p>}
        {!parsed?.error && !Number.isFinite(num) && (
          <p className="error">Indique un número entero de subredes (mínimo 1).</p>
        )}
        {!parsed?.error && Number.isFinite(num) && result && !result.ok && <p className="error">{result.error}</p>}
        {!parsed?.error && Number.isFinite(num) && result?.ok && (
          <div className="result-grid">
            <div className="result-tile">
              <p className="result-tile__k">Bits prestados</p>
              <p className="result-tile__v">{result.borrowedBits}</p>
            </div>
            <div className="result-tile">
              <p className="result-tile__k">Nuevo prefijo</p>
              <p className="result-tile__v">/{result.newPrefix}</p>
            </div>
            <div className="result-tile">
              <p className="result-tile__k">Nueva máscara</p>
              <p className="result-tile__v">{result.newMask}</p>
            </div>
            <div className="result-tile">
              <p className="result-tile__k">Salto (tamaño de bloque)</p>
              <p className="result-tile__v">{result.blockSize.toLocaleString('es-ES')} direcciones</p>
            </div>
            <div className="result-tile">
              <p className="result-tile__k">Subredes posibles (2ᵏ)</p>
              <p className="result-tile__v">{result.subnetsPossible}</p>
            </div>
            <div className="result-tile">
              <p className="result-tile__k">Subredes solicitadas</p>
              <p className="result-tile__v">{result.requested}</p>
            </div>
          </div>
        )}

        {!parsed?.error && Number.isFinite(num) && result?.ok && (
          <>
            <p className="note">
              El número de subredes obtenible con r bits prestados es una potencia de 2. Si el requisito no coincide con
              una potencia de 2, el cálculo redondea hacia arriba el número de bits; pueden quedar subredes no asignadas.
            </p>
            <h4 className="mt">Subredes (primeras {result.totalListed})</h4>
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Red</th>
                    <th>Primer host</th>
                    <th>Último host</th>
                    <th>Broadcast</th>
                  </tr>
                </thead>
                <tbody>
                  {result.list.map((row) => (
                    <tr key={row.index}>
                      <td>{row.index + 1}</td>
                      <td>
                        <code>{row.cidr}</code>
                      </td>
                      <td>
                        <code>{row.firstHost}</code>
                      </td>
                      <td>
                        <code>{row.lastHost}</code>
                      </td>
                      <td>
                        <code>{row.broadcast}</code>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {result.truncated && (
              <p className="muted">
                Vista parcial: {result.totalListed} de {result.subnetsPossible} subredes.
              </p>
            )}
          </>
        )}
      </SectionCard>
    </div>
  )
}
