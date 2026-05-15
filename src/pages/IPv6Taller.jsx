import { EvidenceGallery } from '../components/EvidenceGallery.jsx'
import { SectionCard } from '../components/SectionCard.jsx'

export function IPv6Taller() {
  return (
    <div className="page">
      <header className="page__header">
        <h2>IPv6</h2>
        <p className="lead">
          Direccionamiento de 128 bits en hexadecimal, reglas de abreviatura y tipos de dirección usados en laboratorio
          y en despliegue.
        </p>
      </header>

      <SectionCard>
        <h3>Dirección IPv6</h3>
        <p>
          Cada dirección agrupa <strong>ocho campos de 16 bits</strong> en hexadecimal. Ejemplo expandido:
        </p>
        <p className="mono-block">2001:0db8:0000:0000:0000:0000:0000:0001</p>
        <p>
          Cada hexteto admite hasta cuatro dígitos hexadecimales; la notación completa es extensa, por lo que se aplican
          reglas de compresión.
        </p>
      </SectionCard>

      <SectionCard>
        <h3>Abreviatura</h3>
        <ul className="checklist">
          <li>
            <strong>Supresión de ceros a la izquierda</strong> en cada hexteto.
          </li>
          <li>
            <strong>Secuencia ::</strong> (una sola por dirección) representa uno o más hextetos con valor 0000
            contiguos.
          </li>
        </ul>
        <p>Ejemplo:</p>
        <dl className="kv kv--flat">
          <div>
            <dt>Expandida</dt>
            <dd>
              <code>2001:db8:cafe:0001:0000:0000:0000:0001/64</code>
            </dd>
          </div>
          <div>
            <dt>Simplificada</dt>
            <dd>
              <code>2001:db8:cafe:1::1/64</code>
            </dd>
          </div>
        </dl>
      </SectionCard>

      <SectionCard>
        <h3>Tipos principales</h3>
        <ul className="checklist">
          <li>
            <strong>Global Unicast</strong> — dirección globalmente enrutable. En documentación y laboratorio se emplea
            el prefijo reservado <code>2001:db8::/32</code>.
          </li>
          <li>
            <strong>Link-Local</strong> — prefijo <code>fe80::/10</code>; ámbito de enlace local. No se reenvía como
            tráfico global entre redes.
          </li>
          <li>
            <strong>Loopback</strong> — <code>::1/128</code>, análogo a 127.0.0.1 en IPv4.
          </li>
        </ul>
      </SectionCard>

      <SectionCard>
        <h3>Actividades de laboratorio</h3>
        <ol className="numbered">
          <li>
            <strong>Interfaz de router /64</strong> — Configurar la dirección en forma expandida y verificar la forma
            abreviada en el estado de la interfaz.
          </li>
          <li>
            <strong>Link-Local en estaciones</strong> — Observar direcciones link-local (<code>fe80::/10</code>) en
            interfaces y la comunicación en el mismo segmento L2.
          </li>
          <li>
            <strong>Hosts en la misma subred /64</strong>
            <ul>
              <li>
                Host A: <code>2001:db8:1::10/64</code>
              </li>
              <li>
                Host B: <code>2001:db8:1::20/64</code>
              </li>
            </ul>
            Verificación de conectividad por ICMPv6 entre ambos nodos con topología y gateway según el guion de práctica.
          </li>
        </ol>
      </SectionCard>

      <EvidenceGallery folder="ipv6" title="Evidencias — IPv6" />
    </div>
  )
}
