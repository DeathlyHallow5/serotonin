import { tk } from './i18n'
import type { RecapVerdict } from './types'

export const VERDICT_LABEL: Record<RecapVerdict, string> = {
  good: tk('Хорошо'),
  partial: tk('Неполно'),
  weak: tk('Слабо'),
  missed: tk('Без ответа'),
  unheard: tk('Ответ не записан')
}
