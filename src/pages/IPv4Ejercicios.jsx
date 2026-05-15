import { EvidenceGallery } from '../components/EvidenceGallery.jsx'
import { exerciseFourSubnets, exerciseSixtyFourSubnets } from '../data/ipv4Exercises.js'

function ExerciseCard({ data }) {
  return (
    <article className="exercise-card">
      <h3>{data.title}</h3>
      <p>{data.intro}</p>
      <dl className="kv">
        <div>
          <dt>Bits prestados</dt>
          <dd>{data.bitsBorrowed}</dd>
        </div>
        <div>
          <dt>Nuevo prefijo</dt>
          <dd>/{data.newPrefix}</dd>
        </div>
        <div>
          <dt>Nueva máscara</dt>
          <dd>{data.newMask}</dd>
        </div>
        <div>
          <dt>Salto / tamaño de bloque</dt>
          <dd>
            {data.blockLabel}
            {data.blockSize != null && (
              <span className="muted">
                {' '}
                ({data.blockSize.toLocaleString('es-ES')} direcciones IP)
              </span>
            )}
          </dd>
        </div>
      </dl>
      {data.subnets && (
        <div className="pill-list" role="list">
          {data.subnets.map((s) => (
            <span key={s} className="pill" role="listitem">
              {s}
            </span>
          ))}
        </div>
      )}
      {data.note && <p className="note">{data.note}</p>}
    </article>
  )
}

export function IPv4Ejercicios() {
  return (
    <div className="page">
      <header className="page__header">
        <h2>Ejercicios IPv4</h2>
        <p className="lead">
          Desarrollo sobre la red privada <strong>10.0.0.0/8</strong>: resultados tabulados para cuatro y sesenta y
          cuatro subredes.
        </p>
      </header>

      <div className="stack">
        <ExerciseCard data={exerciseFourSubnets} />
        <ExerciseCard data={exerciseSixtyFourSubnets} />
      </div>

      <EvidenceGallery folder="ipv4" title="Evidencias — IPv4" />

      <EvidenceGallery folder="packet-tracer" title="Evidencias — Packet Tracer" />
    </div>
  )
}
