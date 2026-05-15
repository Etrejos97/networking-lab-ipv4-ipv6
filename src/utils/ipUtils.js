/**
 * Utilidades IPv4 para parseo y conversión (valores sin signo de 32 bits).
 */

const IPV4_REGEX =
  /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/

export function isValidIpv4(ip) {
  return IPV4_REGEX.test(String(ip).trim())
}

export function ipv4ToInt(ip) {
  const parts = String(ip)
    .trim()
    .split('.')
    .map((p) => parseInt(p, 10))
  return ((parts[0] << 24) | (parts[1] << 16) | (parts[2] << 8) | parts[3]) >>> 0
}

export function intToIpv4(n) {
  const x = n >>> 0
  return [
    (x >>> 24) & 255,
    (x >>> 16) & 255,
    (x >>> 8) & 255,
    x & 255,
  ].join('.')
}

export function applyNetworkMask(int, prefix) {
  const p = Math.max(0, Math.min(32, prefix))
  const hostBits = 32 - p
  if (hostBits === 0) return int >>> 0
  const mask = (0xffffffff << hostBits) >>> 0
  return (int & mask) >>> 0
}

export function prefixToDottedMask(prefix) {
  const p = Math.max(0, Math.min(32, prefix))
  const mask = p === 0 ? 0 : (0xffffffff << (32 - p)) >>> 0
  return intToIpv4(mask)
}

/**
 * Si no hay CIDR, infiere un prefijo razonable para redes típicas de clase / RFC1918.
 */
export function guessDefaultPrefix(o1, o2) {
  if (o1 === 10) return 8
  if (o1 === 172 && o2 >= 16 && o2 <= 31) return 12
  if (o1 === 192 && o2 === 168) return 24
  if (o1 === 127) return 8
  return 24
}

/**
 * Acepta "10.0.0.0", "10.0.0.0/8", espacios extra.
 * Devuelve { ip, prefix } o { error }.
 */
export function parseNetworkInput(raw) {
  const s = String(raw).trim()
  if (!s) return { error: 'Indique una dirección de red IPv4.' }

  let ipPart = s
  let prefix = null

  if (s.includes('/')) {
    const [a, b] = s.split('/')
    ipPart = a.trim()
    const p = parseInt(String(b).trim(), 10)
    if (!Number.isFinite(p) || p < 0 || p > 32) {
      return { error: 'El prefijo CIDR debe estar entre 0 y 32.' }
    }
    prefix = p
  }

  if (!isValidIpv4(ipPart)) {
    return { error: 'Dirección IPv4 no válida (cuatro octetos entre 0 y 255).' }
  }

  const parts = ipPart.split('.').map((x) => parseInt(x, 10))
  if (prefix === null) {
    prefix = guessDefaultPrefix(parts[0], parts[1])
  }

  const int = ipv4ToInt(ipPart)
  const network = applyNetworkMask(int, prefix)

  if (int !== network) {
    return {
      error: `La dirección no es de red con /${prefix}. Dirección de red sugerida: ${intToIpv4(network)}/${prefix}.`,
    }
  }

  return { ip: ipPart, prefix, networkInt: network }
}
