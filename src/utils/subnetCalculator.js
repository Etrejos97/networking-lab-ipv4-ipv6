import { intToIpv4, prefixToDottedMask } from './ipUtils.js'

function ceilLog2(n) {
  if (n <= 1) return 0
  return Math.ceil(Math.log2(n))
}

/**
 * Calcula subneteo FLSM: a partir de una red base (prefijo) y N subredes deseadas.
 *
 * @param {object} params
 * @param {number} params.networkInt - dirección de red alineada (uint32)
 * @param {number} params.oldPrefix - prefijo original (ej. 8)
 * @param {number} params.numSubnets - cuántas subredes necesitas (mínimo 1)
 * @param {number} [params.maxList=64] - máximo de subredes a listar
 */
export function calculateSubnetting({ networkInt, oldPrefix, numSubnets, maxList = 64 }) {
  const hostBitsOriginal = 32 - oldPrefix

  if (!Number.isFinite(numSubnets) || numSubnets < 1) {
    return { ok: false, error: 'El número de subredes debe ser un entero mayor o igual que 1.' }
  }

  if (!Number.isInteger(numSubnets)) {
    return { ok: false, error: 'Indique un número entero de subredes (sin parte decimal).' }
  }

  const borrowedBits = ceilLog2(numSubnets)
  const newPrefix = oldPrefix + borrowedBits

  if (borrowedBits > hostBitsOriginal) {
    return {
      ok: false,
      error: `No hay suficientes bits de host: con /${oldPrefix} solo puedes tomar hasta ${hostBitsOriginal} bits para subredes.`,
    }
  }

  if (newPrefix > 30) {
    return {
      ok: false,
      error: `Prefijo resultante /${newPrefix} supera el límite /30 (se requieren al menos dos direcciones de host por subred).`,
    }
  }

  const blockSize = 2 ** (32 - newPrefix)
  const subnetsPossible = 2 ** borrowedBits
  const newMask = prefixToDottedMask(newPrefix)

  const list = []
  const cap = Math.min(subnetsPossible, maxList)
  for (let i = 0; i < cap; i++) {
    const start = (networkInt + i * blockSize) >>> 0
    list.push({
      index: i,
      network: intToIpv4(start),
      cidr: `${intToIpv4(start)}/${newPrefix}`,
      broadcast: intToIpv4((start + blockSize - 1) >>> 0),
      firstHost: intToIpv4((start + 1) >>> 0),
      lastHost: intToIpv4((start + blockSize - 2) >>> 0),
    })
  }

  return {
    ok: true,
    borrowedBits,
    newPrefix,
    newMask,
    blockSize,
    subnetsPossible,
    requested: numSubnets,
    list,
    truncated: subnetsPossible > cap,
    totalListed: cap,
  }
}
