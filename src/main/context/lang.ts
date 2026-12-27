import type { Lang } from '@shared/types'

// English and Polish share the alphabet, so I count the words that belong to only one of them. «do», «to», «i», «a» and
// «no» exist in both and say nothing. Forms without diacritics are here because people type «prosze» and «sie».
const POLISH =
  /(?<!\p{L})(?:jest|są|się|sie|co|czym|czemu|czego|dlaczego|jak|kiedy|gdzie|skąd|jaki|jaka|jakie|jakich|jakim|jaką|kto|który|która|które|których|ile|czy|po|na|w|z|ze|od|dla|przez|oraz|lub|albo|ale|nie|tak|że|przy|między|pan|pani|pana|państwo|proszę|prosze|mnie|swój|swoje|swoim|swoich|swojej|twoje|twój|opowiedz|opowiedzieć|opowiedziec|opisz|opisać|opisac|wyjaśnij|wyjasnij|wyjaśnić|wyjasnic|wytłumacz|wytlumacz|porównaj|porownaj|wymień|wymien|podaj|omów|omow|napisz|działa|dziala|różni|rozni|możesz|mozesz|może|moze|był|była|jestem|mam|masz)(?!\p{L})|\p{L}*[ąćęłńśźż]\p{L}*/giu
const ENGLISH =
  /(?<!\p{L})(?:the|an|is|are|was|were|be|been|what|why|how|when|where|which|who|you|your|my|we|our|they|of|in|on|at|for|with|and|or|but|from|between|did|does|can|could|would|will|should|have|has|had|this|that|it|tell|me|about|explain|describe|compare|give|walk|through|use|work|if|not)(?!\p{L})/giu

export function looksPolish(text: string): boolean {
  // A name such as «Łódź» in an English question must not outweigh the English around it.
  return (text.match(POLISH)?.length ?? 0) > (text.match(ENGLISH)?.length ?? 0)
}

export function detectLang(text: string): Lang {
  if (/[іїєґ]/i.test(text) || /(^|\s)(що|чи|розкажіть|поясніть|який|яка|які)(?!\p{L})/iu.test(text)) return 'uk'
  if (/\p{Script=Cyrillic}/u.test(text)) return 'ru'
  return looksPolish(text) ? 'pl' : 'en'
}
