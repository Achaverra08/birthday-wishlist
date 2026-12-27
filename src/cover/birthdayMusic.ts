/**
 * Caja de música y estallido de confeti hechos con Web Audio, sin archivos.
 * La melodía es la tradicional de cumpleaños, de 1893 y de dominio público.
 */
type Note = readonly [pitch: number, beats: number]

const BEAT = 0.42
const START = 0.55

const melody: Note[] = [
  [72, 0.75], [72, 0.25], [74, 1], [72, 1], [77, 1], [76, 2],
  [72, 0.75], [72, 0.25], [74, 1], [72, 1], [79, 1], [77, 2],
  [72, 0.75], [72, 0.25], [84, 1], [81, 1], [77, 1], [76, 1], [74, 1],
  [82, 0.75], [82, 0.25], [81, 1], [77, 1], [79, 1], [77, 3],
]

/** Un acorde por compás; el primero entra después de la anacrusa. */
const chords = [[53, 57, 60], [48, 52, 55], [48, 52, 55], [53, 57, 60], [53, 57, 60], [46, 50, 53], [53, 57, 60], [53, 57, 60]]

const frequency = (pitch: number) => 440 * 2 ** ((pitch - 69) / 12)

const ringBell = (audio: BaseAudioContext, out: AudioNode, pitch: number, at: number, volume: number, ring: number) => {
  for (const [ratio, share] of [[1, 1], [2, 0.32], [4.07, 0.12]] as const) {
    const tone = audio.createOscillator()
    const level = audio.createGain()
    tone.frequency.value = frequency(pitch) * ratio
    level.gain.setValueAtTime(0.0001, at)
    level.gain.exponentialRampToValueAtTime(volume * share, at + 0.006)
    level.gain.exponentialRampToValueAtTime(0.0001, at + ring / Math.sqrt(ratio))
    tone.connect(level).connect(out)
    tone.start(at)
    tone.stop(at + ring)
  }
}

const popConfetti = (audio: BaseAudioContext, out: AudioNode, at: number) => {
  const length = Math.floor(audio.sampleRate * 0.35)
  const buffer = audio.createBuffer(1, length, audio.sampleRate)
  buffer.getChannelData(0).forEach((_, index, samples) => { samples[index] = (Math.random() * 2 - 1) * (1 - index / length) ** 5 })
  const burst = audio.createBufferSource()
  const color = audio.createBiquadFilter()
  const level = audio.createGain()
  burst.buffer = buffer
  color.type = 'bandpass'
  color.frequency.value = 1400
  color.Q.value = 0.6
  level.gain.value = 0.7
  burst.connect(color).connect(level).connect(out)
  burst.start(at)
}

/** Deja programado todo y devuelve el segundo en que termina. */
export const scheduleBirthday = (audio: BaseAudioContext, out: AudioNode, from: number) => {
  popConfetti(audio, out, from)
  popConfetti(audio, out, from + 0.13)
  ;[89, 93, 96, 101].forEach((pitch, index) => ringBell(audio, out, pitch, from + 0.12 + index * 0.07, 0.07, 0.9))

  let at = from + START
  for (const [pitch, beats] of melody) {
    ringBell(audio, out, pitch, at, 0.24, 1.7)
    at += beats * BEAT
  }
  chords.forEach((chord, bar) => chord.forEach((pitch, beat) => ringBell(audio, out, pitch, from + START + (1 + bar * 3 + beat) * BEAT, 0.1, 1.6)))
  return at + 1
}

let playing: { audio: AudioContext; timer: number; onEnd: () => void } | null = null

export const stopBirthday = () => {
  if (!playing) return
  const { audio, timer, onEnd } = playing
  playing = null
  clearTimeout(timer)
  void audio.close()
  onEnd()
}

/** Debe llamarse desde un toque: los navegadores no dejan sonar nada antes. */
export const playBirthday = (onEnd: () => void) => {
  stopBirthday()
  if (!('AudioContext' in window)) return onEnd()
  const audio = new AudioContext()
  void audio.resume()
  const end = scheduleBirthday(audio, audio.destination, audio.currentTime + 0.05)
  playing = { audio, onEnd, timer: window.setTimeout(stopBirthday, end * 1000) }
}
