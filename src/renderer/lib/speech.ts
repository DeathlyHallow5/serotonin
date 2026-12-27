import type { Lang } from '@shared/types'
import { useEffect, useState } from 'react'
import { micGate } from './audio'

/** Only voices installed in the system: a network voice would send the question to its maker. */
function pick(lang: Lang): SpeechSynthesisVoice | null {
  const all = window.speechSynthesis.getVoices().filter((v) => v.localService && v.lang.toLowerCase().startsWith(lang))
  return all.find((v) => v.default) ?? all[0] ?? null
}

export function useVoice(lang: Lang): SpeechSynthesisVoice | null {
  const [voice, setVoice] = useState(() => pick(lang))
  useEffect(() => {
    const update = () => setVoice(pick(lang))
    update()
    window.speechSynthesis.addEventListener('voiceschanged', update)
    return () => window.speechSynthesis.removeEventListener('voiceschanged', update)
  }, [lang])
  return voice
}

// Chromium collects an utterance nobody holds, and then its end event never comes.
let current: SpeechSynthesisUtterance | null = null

export function say(text: string, voice: SpeechSynthesisVoice): void {
  window.speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.voice = voice
  u.lang = voice.lang
  current = u
  const open = () => {
    if (current !== u) return
    current = null
    micGate.closed = false
  }
  u.onstart = () => {
    if (current === u) micGate.closed = true
  }
  u.onend = open
  u.onerror = open
  window.speechSynthesis.speak(u)
}
