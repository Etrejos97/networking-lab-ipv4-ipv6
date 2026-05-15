/** Datos resueltos para la pestaña de ejercicios (red base 10.0.0.0/8). */

export const exerciseFourSubnets = {
  title: 'Ejercicio 1 — Dividir 10.0.0.0 en 4 subredes',
  intro:
    'Red base 10.0.0.0/8 (255.0.0.0). Cuatro subredes: r = 2 bits del campo host (2² = 4); prefijo resultante /10.',
  bitsBorrowed: 2,
  newPrefix: 10,
  newMask: '255.192.0.0',
  blockSize: 4194304,
  blockLabel: '4 194 304 direcciones por subred (salto de red)',
  subnets: [
    '10.0.0.0/10',
    '10.64.0.0/10',
    '10.128.0.0/10',
    '10.192.0.0/10',
  ],
}

export const exerciseSixtyFourSubnets = {
  title: 'Ejercicio 2 — Dividir 10.0.0.0 en 64 subredes exactas',
  intro:
    'Misma red 10.0.0.0/8. Sesenta y cuatro subredes: r = 6 (2⁶ = 64); prefijo /14; máscara 255.252.0.0.',
  bitsBorrowed: 6,
  newPrefix: 14,
  newMask: '255.252.0.0',
  blockSize: 262144,
  blockLabel: '262 144 direcciones por subred (salto de red)',
  note:
    'Primera subred: 10.0.0.0/14; incremento de dirección de red: 262144 (10.4.0.0/14, 10.8.0.0/14, …).',
}
