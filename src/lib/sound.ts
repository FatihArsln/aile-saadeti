const KEY = 'aile_saadeti_sound'

export const isSoundOn = () => localStorage.getItem(KEY) === 'on'
export const setSoundOn = (on: boolean) => localStorage.setItem(KEY, on ? 'on' : 'off')

let ctx: AudioContext | null = null

// Kurzer, leiser Erfolgston (nur wenn Töne eingeschaltet sind)
export const playSuccess = () => {
  if (!isSoundOn()) return
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!AC) return
  ctx ||= new AC()
  const t = ctx.currentTime
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = 'sine'
  osc.frequency.setValueAtTime(523.25, t)
  osc.frequency.exponentialRampToValueAtTime(784, t + 0.18)
  gain.gain.setValueAtTime(1e-4, t)
  gain.gain.exponentialRampToValueAtTime(0.04, t + 0.03)
  gain.gain.exponentialRampToValueAtTime(1e-4, t + 0.28)
  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.start(t)
  osc.stop(t + 0.3)
}
