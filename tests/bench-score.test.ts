import { describe, expect, it } from 'vitest'
import { errors, readWav, words } from '../bench/score'
import { encodeWav } from '../src/main/asr/whisper'

describe('recognition score', () => {
  it('counts wrong, missing and extra words, not punctuation and case', () => {
    const e = (a: string, b: string) => errors(words(a), words(b))
    expect(e('Что такое XSS?', 'что такое xss')).toBe(0)
    expect(e('Что такое XSS?', 'что такое иксы')).toBe(1)
    expect(e('a b c', 'a c')).toBe(1)
    expect(e('a b', 'a x b y')).toBe(2)
    expect(e('a b', '')).toBe(2)
    expect(e('', 'a')).toBe(1)
  })

  it('reads the samples of a recording and refuses another format', () => {
    const pcm = Int16Array.from([1, -2, 3, 32767])
    expect(readWav(encodeWav(pcm))).toEqual(pcm)
    expect(() => readWav(encodeWav(pcm, 44100))).toThrow('16 kHz')
    expect(() => readWav(Buffer.from('nope'.repeat(20)))).toThrow()
  })
})
