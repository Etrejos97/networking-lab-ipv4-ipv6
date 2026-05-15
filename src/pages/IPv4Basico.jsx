import { SectionCard } from '../components/SectionCard.jsx'

export function IPv4Basico() {
  return (
    <div className="page">
      <header className="page__header">
        <h2>IPv4 básico</h2>
        <p className="lead">
          Fundamentos de direccionamiento IPv4 y subneteo: máscara, prefijo y partición de una red en subredes.
        </p>
      </header>

      <SectionCard>
        <h3>¿Qué es una red IPv4?</h3>
        <p>
          Una dirección IPv4 son 32 bits, habitualmente en cuatro octetos (por ejemplo <strong>192.168.1.10</strong>).
          Pertenece a una <strong>red</strong>: conjunto de nodos que comparten el mismo prefijo de bits según la{' '}
          <strong>máscara</strong>. La máscara delimita la porción de red y la porción de host.
        </p>
      </SectionCard>

      <SectionCard>
        <h3>¿Qué es subnetting?</h3>
        <p>
          <strong>Subnetting</strong> divide una red mayor en varias subredes tomando bits del campo de host para
          ampliar el prefijo. Cada subred dispone de su rango de direcciones, dirección de broadcast y, en despliegues
          reales, suele asociarse a segmentos lógicos (por ejemplo VLAN) o enlaces de router.
        </p>
      </SectionCard>

      <SectionCard>
        <h3>Ejemplo clase C — 192.168.1.0 / 255.255.255.0</h3>
        <p>
          Con máscara <strong>255.255.255.0</strong> (<strong>/24</strong>), tres octetos identifican la red y uno el
          host. El rango abarca 192.168.1.0 (dirección de red) a 192.168.1.255 (broadcast); direcciones de host habituales:
          .1 a .254.
        </p>
        <p>
          Para obtener <strong>dos subredes</strong> se toma <strong>un bit</strong> adicional del host (2¹ = 2). La
          máscara pasa a <strong>255.255.255.128</strong> (<strong>/25</strong>) y cada subred conserva la mitad de
          direcciones respecto al /24 original.
        </p>
        <ul className="checklist">
          <li>
            <strong>Red 1:</strong> 192.168.1.0 — hosts .1 a .126 — broadcast .127
          </li>
          <li>
            <strong>Red 2:</strong> 192.168.1.128 — hosts .129 a .254 — broadcast .255
          </li>
          <li>
            <strong>Máscara nueva:</strong> 255.255.255.128
          </li>
        </ul>
      </SectionCard>

      <SectionCard>
        <h3>Ejemplo clase B — 172.16.0.0 / 255.255.0.0</h3>
        <p>
          Con <strong>255.255.0.0</strong> (<strong>/16</strong>), los dos primeros octetos definen la red: el espacio de
          hosts es muy amplio. En entornos corporativos o de campus se segmenta habitualmente en subredes o VLAN por
          tráfico, seguridad y administración, aplicando el mismo criterio de préstamo de bits del campo host.
        </p>
      </SectionCard>

      <SectionCard>
        <h3>Procedimiento resumido</h3>
        <ol className="steps">
          <li>
            <span className="steps__num">1</span>
            <div>
              <strong>Red y máscara inicial</strong>
              <p>Dirección de red y prefijo CIDR (o máscara en decimal punteado).</p>
            </div>
          </li>
          <li>
            <span className="steps__num">2</span>
            <div>
              <strong>Número de subredes</strong>
              <p>Determinar r tal que 2ʳ sea mayor o igual al número de subredes requerido.</p>
            </div>
          </li>
          <li>
            <span className="steps__num">3</span>
            <div>
              <strong>Nuevo prefijo y máscara</strong>
              <p>Sumar r al prefijo original: se obtiene la máscara nueva y el tamaño de bloque (salto).</p>
            </div>
          </li>
          <li>
            <span className="steps__num">4</span>
            <div>
              <strong>Listado de subredes</strong>
              <p>A partir de la red base, sumar el salto de forma iterativa hasta cubrir el plan de direccionamiento.</p>
            </div>
          </li>
        </ol>
      </SectionCard>
    </div>
  )
}
