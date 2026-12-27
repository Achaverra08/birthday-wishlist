const colors = ['#c6a15b', '#e8dcc4', '#f7f2e9', '#f3cf7a', '#8f6a2a']

const load = async () => (await import('canvas-confetti')).default

/** Dos cañones laterales y una lluvia corta al abrir la lista. */
export const openWithConfetti = async (signal: AbortSignal) => {
  const confetti = await load()
  const cannon = (angle: number, x: number) =>
    void confetti({ particleCount: 70, angle, spread: 62, startVelocity: 58, origin: { x, y: 0.75 }, colors, scalar: 1.1, disableForReducedMotion: true })
  const rain = () =>
    void confetti({ particleCount: 3, angle: 270, spread: 120, startVelocity: 12, ticks: 420, gravity: 0.5, drift: Math.random() - 0.5, origin: { x: Math.random(), y: -0.05 }, colors, disableForReducedMotion: true })

  if (signal.aborted) return
  cannon(60, 0)
  cannon(120, 1)
  const timer = setInterval(rain, 90)
  const stop = () => clearInterval(timer)
  setTimeout(stop, 6000)
  signal.addEventListener('abort', stop)
}

/** Estallido desde las velas, en proporción de la pantalla. */
export const burstFrom = async (source: Element) => {
  const { left, top, width, height } = source.getBoundingClientRect()
  const origin = { x: (left + width / 2) / window.innerWidth, y: (top + height * 0.35) / window.innerHeight }
  const confetti = await load()
  void confetti({ particleCount: 130, spread: 100, startVelocity: 46, origin, colors, disableForReducedMotion: true })
  void confetti({ particleCount: 50, spread: 160, startVelocity: 28, scalar: 1.5, origin, colors, disableForReducedMotion: true })
}
