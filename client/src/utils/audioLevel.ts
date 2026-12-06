/** A level reader on top of an AnalyserNode. */
export interface LevelMeter {
  analyser: AnalyserNode
  samples: Float32Array<ArrayBuffer>
}

/** Attaches a meter to `context`. Connect the sound you want measured into `analyser`. */
export function createLevelMeter(context: AudioContext): LevelMeter {
  const analyser = context.createAnalyser()
  analyser.fftSize = 512
  return { analyser, samples: new Float32Array(analyser.fftSize) }
}

/**
 * How loud the sound going through the meter is right now, 0 to 1. Speech rarely goes past
 * a quarter of full scale, so the raw value is scaled up to use the whole range.
 */
export function readLevel(meter: LevelMeter | null): number {
  if (!meter) return 0
  meter.analyser.getFloatTimeDomainData(meter.samples)
  let sum = 0
  for (const sample of meter.samples) sum += sample * sample
  return Math.min(1, Math.sqrt(sum / meter.samples.length) * 4)
}
