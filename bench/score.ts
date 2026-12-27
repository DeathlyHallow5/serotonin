/** Words without punctuation and case: a comma or a capital letter is not a recognition error. */
export function words(text: string): string[] {
  return (
    text
      .toLowerCase()
      .replaceAll('ё', 'е')
      .match(/[\p{L}\p{N}]+/gu) ?? []
  )
}

/** Substituted, missing and extra words together (the numerator of the word error rate). */
export function errors(want: string[], got: string[]): number {
  let prev = got.map((_, j) => j + 1)
  prev.unshift(0)
  for (const [i, w] of want.entries()) {
    const row = [i + 1]
    for (const [j, g] of got.entries()) row.push(Math.min(prev[j + 1] + 1, row[j] + 1, prev[j] + (w === g ? 0 : 1)))
    prev = row
  }
  return prev[got.length]
}

/** Samples of a 16 kHz mono 16-bit WAV file. */
export function readWav(file: Buffer): Int16Array {
  if (file.toString('latin1', 0, 4) !== 'RIFF' || file.toString('latin1', 8, 12) !== 'WAVE') throw new Error('not a WAV file')
  let format = ''
  for (let at = 12; at + 8 <= file.length;) {
    const id = file.toString('latin1', at, at + 4)
    const size = file.readUInt32LE(at + 4)
    if (id === 'fmt ') format = [file.readUInt16LE(at + 8), file.readUInt16LE(at + 10), file.readUInt32LE(at + 12), file.readUInt16LE(at + 22)].join()
    if (id === 'data') {
      if (format !== '1,1,16000,16') throw new Error('the recording must be 16 kHz, mono, 16-bit PCM')
      const end = Math.min(file.length, at + 8 + size)
      const data = file.subarray(at + 8, end - ((end - at) % 2))
      return new Int16Array(data.buffer.slice(data.byteOffset, data.byteOffset + data.length))
    }
    at += 8 + size + (size % 2)
  }
  throw new Error('no sound in the file')
}
