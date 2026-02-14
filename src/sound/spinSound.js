export default function createSpinSound() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext
  const ctx = new AudioCtx()
  let osc = null
  let gain = null

  function start(duration = 5) {
    if (ctx.state === 'suspended') ctx.resume()
    stop()
    osc = ctx.createOscillator()
    gain = ctx.createGain()
    osc.type = 'sawtooth'
    osc.frequency.setValueAtTime(220, ctx.currentTime)
    // ramp up frequency for excitement
    osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + duration)

    gain.gain.setValueAtTime(0.0001, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + 0.06)
    // fade out by end
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration)

    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start()
  }

  function stop() {
    try {
      if (osc) {
        osc.stop()
      }
    } catch (e) {}
    osc = null
    gain = null
  }

  function tick() {
    if (ctx.state === 'suspended') ctx.resume()
    const tOsc = ctx.createOscillator()
    const tGain = ctx.createGain()
    tOsc.type = 'sine'
    tOsc.frequency.setValueAtTime(1400, ctx.currentTime)
    tOsc.frequency.exponentialRampToValueAtTime(700, ctx.currentTime + 0.12)
    tGain.gain.setValueAtTime(0.0001, ctx.currentTime)
    tGain.gain.exponentialRampToValueAtTime(0.35, ctx.currentTime + 0.004)
    tGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.18)
    tOsc.connect(tGain)
    tGain.connect(ctx.destination)
    tOsc.start()
    tOsc.stop(ctx.currentTime + 0.2)
  }

  return { start, stop, tick }
}
