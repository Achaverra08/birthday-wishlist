/**
 * Ritmo de fiesta original, hecho con Web Audio y sin archivos: dembow, bajo, acordes y una melodía corta.
 */
const STEP = 60 / 98 / 4
const BARS = 16
const LEAD_IN = 0.3

const harmony = [
  { root: 41, chord: [65, 69, 72] },
  { root: 43, chord: [67, 71, 74] },
  { root: 45, chord: [69, 72, 76] },
  { root: 48, chord: [67, 72, 76] },
]
const bassSteps = [0, 3, 6, 8, 11, 14]
const chordSteps = [2, 6, 10, 13]

/** Dos compases de pregunta y dos de respuesta: [paso, nota, pasos que dura]. */
const riff = [
  [0, 81, 2], [3, 79, 2], [6, 76, 2], [8, 77, 3], [12, 76, 2], [14, 77, 2],
  [16, 79, 3], [19, 77, 2], [22, 74, 4], [28, 74, 2], [30, 76, 2],
  [32, 81, 2], [35, 79, 2], [38, 76, 2], [40, 72, 3], [44, 74, 2], [46, 76, 2],
  [48, 79, 3], [51, 76, 3], [54, 84, 6],
] as const

const frequency = (pitch: number) => 440 * 2 ** ((pitch - 69) / 12)

const createBand = (audio: BaseAudioContext, out: AudioNode) => {
  const noise = audio.createBuffer(1, audio.sampleRate, audio.sampleRate)
  noise.getChannelData(0).forEach((_, index, samples) => { samples[index] = Math.random() * 2 - 1 })

  const fading = (at: number, volume: number, length: number) => {
    const level = audio.createGain()
    level.gain.setValueAtTime(0.0001, at)
    level.gain.exponentialRampToValueAtTime(volume, at + 0.005)
    level.gain.exponentialRampToValueAtTime(0.0001, at + length)
    level.connect(out)
    return level
  }

  const hiss = (at: number, type: BiquadFilterType, tone: number, volume: number, length: number) => {
    const source = audio.createBufferSource()
    const filter = audio.createBiquadFilter()
    source.buffer = noise
    filter.type = type
    filter.frequency.value = tone
    source.connect(filter).connect(fading(at, volume, length))
    source.start(at, Math.random() * 0.5, length)
  }

  const tone = (at: number, type: OscillatorType, pitch: number, volume: number, length: number, brightness: number) => {
    const source = audio.createOscillator()
    const filter = audio.createBiquadFilter()
    source.type = type
    source.frequency.value = frequency(pitch)
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(brightness, at)
    filter.frequency.exponentialRampToValueAtTime(Math.max(200, brightness / 5), at + length)
    source.connect(filter).connect(fading(at, volume, length))
    source.start(at)
    source.stop(at + length)
  }

  return {
    kick: (at: number) => {
      const source = audio.createOscillator()
      source.frequency.setValueAtTime(150, at)
      source.frequency.exponentialRampToValueAtTime(48, at + 0.11)
      source.connect(fading(at, 0.85, 0.28))
      source.start(at)
      source.stop(at + 0.3)
    },
    snare: (at: number) => {
      hiss(at, 'bandpass', 1900, 0.5, 0.15)
      tone(at, 'triangle', 57, 0.22, 0.09, 2400)
    },
    shaker: (at: number, accent: boolean) => hiss(at, 'highpass', 7500, accent ? 0.11 : 0.05, 0.05),
    crash: (at: number) => hiss(at, 'highpass', 4200, 0.3, 0.95),
    pop: (at: number) => hiss(at, 'bandpass', 1300, 0.6, 0.2),
    bass: (at: number, pitch: number) => tone(at, 'sawtooth', pitch, 0.36, STEP * 2.7, 650),
    stab: (at: number, chord: number[]) => chord.forEach((pitch) => tone(at, 'triangle', pitch, 0.13, 0.24, 3200)),
    lead: (at: number, pitch: number, length: number) => {
      tone(at, 'square', pitch, 0.1, length + 0.12, 3800)
      tone(at, 'sine', pitch + 12, 0.07, length + 0.2, 6000)
    },
  }
}

/** Une todo a un volumen parejo para que no sature en el celular. */
const createMaster = (audio: BaseAudioContext) => {
  const compressor = audio.createDynamicsCompressor()
  const volume = audio.createGain()
  compressor.threshold.value = -16
  compressor.ratio.value = 5
  volume.gain.value = 0.76
  compressor.connect(volume).connect(audio.destination)
  return compressor
}

/** Deja programada la canción y devuelve el segundo en que termina. */
export const scheduleParty = (audio: BaseAudioContext, from: number) => {
  const band = createBand(audio, createMaster(audio))
  const start = from + LEAD_IN
  const at = (step: number) => start + step * STEP
  band.pop(from)
  band.pop(from + 0.12)

  Array.from({ length: BARS / 4 }, () => harmony).flat().forEach(({ root, chord }, bar) => {
    const first = bar * 16
    const isBreak = bar === 7
    if (bar % 8 === 0) band.crash(at(first))
    for (const beat of [0, 4, 8, 12]) if (!isBreak || beat === 0) band.kick(at(first + beat))
    for (const step of [3, 6, 11, 14]) band.snare(at(first + step))
    for (let step = 0; step < 16; step += 1) band.shaker(at(first + step), step % 4 === 2)
    for (const step of bassSteps) band.bass(at(first + step), root)
    for (const step of chordSteps) band.stab(at(first + step), chord)
  })
  for (let phrase = 0; phrase < BARS / 4; phrase += 1) {
    for (const [step, pitch, length] of riff) band.lead(at(phrase * 64 + step), pitch, length * STEP)
  }
  const last = at(BARS * 16)
  band.kick(last)
  band.crash(last)
  band.stab(last, [60, 64, 67, 72])
  return last + 1
}

let playing: { audio: AudioContext; timer: number; onEnd: () => void } | null = null

export const stopParty = () => {
  if (!playing) return
  const { audio, timer, onEnd } = playing
  playing = null
  clearTimeout(timer)
  void audio.close()
  onEnd()
}

/** Debe llamarse desde un toque: los navegadores no dejan sonar nada antes. */
export const playParty = (onEnd: () => void) => {
  stopParty()
  if (!('AudioContext' in window)) return onEnd()
  const audio = new AudioContext()
  void audio.resume()
  const end = scheduleParty(audio, audio.currentTime + 0.05)
  playing = { audio, onEnd, timer: window.setTimeout(stopParty, end * 1000) }
}
