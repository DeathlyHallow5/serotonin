import { t } from '@shared/i18n'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { pretty } from '../lib/keys'
import { fit, place, visible, type Box, type Place } from '../lib/tourPlace'
import type { Ctx, Page } from './App'

interface Step {
  page: Page
  /** data-tour of the place to show; without it the card stands in the middle. */
  target?: string
  title: string
  text: string
}

function steps(ctx: Ctx): Step[] {
  const k = ctx.settings.shortcuts
  return [
    {
      page: 'home',
      title: t('Как работает Serotonin'),
      text: t('Он слушает разговор, замечает вопрос к вам и показывает короткий ответ в окне поверх других программ. Покажу, где что находится.')
    },
    {
      page: 'home',
      target: 'prep',
      title: t('Сначала подготовка'),
      text: t(
        'Впишите компанию и вакансию, выберите тип интервью, прикрепите резюме и описание вакансии. Чем больше фактов, тем точнее подсказки. На каждую вакансию удобно завести свой профиль.'
      )
    },
    {
      page: 'home',
      target: 'modes',
      title: t('Выберите режим'),
      text: t(
        'Тренировка отвечает и на ваш голос, с неё удобно начать. В интервью подсказки идут только на речь собеседника. Встреча просто записывает транскрипт.'
      )
    },
    {
      page: 'home',
      target: 'ready',
      title: t('Проверьте перед звонком'),
      text: t(
        'Здесь видно, работают ли микрофон, звук собеседника, распознавание и модель ответов. Зелёная точка: всё в порядке. Микрофон и звук включаются вместе с сессией.'
      )
    },
    {
      page: 'home',
      target: 'start',
      title: t('Начните сессию'),
      text: t('После нажатия приложение начнёт слушать. Предупредите собеседника о записи и помощи ИИ.')
    },
    {
      page: 'home',
      target: 'keys',
      title: t('Управляйте с клавиатуры'),
      text: ctx.settings.autoAnswer
        ? t(
            'Ответ на вопрос появляется сам. Если вопрос не замечен, нажмите {answer}. Окно с подсказками прячет и возвращает {toggle}, снимок экрана делает {snap}.',
            {
              answer: pretty(k.answerNow),
              toggle: pretty(k.toggleOverlay),
              snap: pretty(k.snapRegion)
            }
          )
        : t('Автоответ выключен: когда прозвучит вопрос, нажмите {answer}. Окно с подсказками прячет и возвращает {toggle}, снимок экрана делает {snap}.', {
            answer: pretty(k.answerNow),
            toggle: pretty(k.toggleOverlay),
            snap: pretty(k.snapRegion)
          })
    },
    {
      page: 'train',
      target: 'nav-train',
      title: t('Потренируйтесь заранее'),
      text: t(
        'В «Подготовке» приложение сравнит вакансию с резюме, проведёт пробное собеседование, даст карточки по слабым местам и покажет, что меняется от разговора к разговору.'
      )
    },
    {
      page: 'live',
      target: 'live-grid',
      title: t('Так выглядит сессия'),
      text: t('Слева появляется речь обоих, справа вопрос и ответ. Вопрос можно и напечатать, если распознавание ошиблось.')
    },
    {
      page: 'history',
      target: 'nav-history',
      title: t('После разговора'),
      text: t('В истории лежат прошлые сессии. Откройте любую и нажмите «Подвести итоги»: увидите свои ответы, слабые места и что подтянуть.')
    },
    {
      page: 'settings',
      target: 'nav-settings',
      title: t('Настройки'),
      text: t('Здесь модели и ключи, распознавание и звук, приватность и горячие клавиши.')
    },
    {
      page: 'home',
      target: 'help',
      title: t('Гайд всегда под рукой'),
      text: t('Его можно открыть снова этой кнопкой. Для начала попробуйте тренировку: задайте вопрос вслух и посмотрите, как придёт ответ.')
    }
  ]
}

interface View {
  hole: Box | null
  at: Place
}

export function Tour({ ctx, page, onEnd }: { ctx: Ctx; page: Page; onEnd: () => void }) {
  const [i, setI] = useState(0)
  const [view, setView] = useState<View | null>(null)
  const card = useRef<HTMLDivElement>(null)
  const next = useRef<HTMLButtonElement>(null)
  const all = steps(ctx)
  const step = all[i]
  const last = i === all.length - 1
  const forward = () => (last ? onEnd() : setI(i + 1))
  const back = () => setI(Math.max(0, i - 1))

  useEffect(() => {
    if (page !== step.page) ctx.go(step.page)
    // Only a new step changes the page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i])

  // The page under the tour still loads, resizes and scrolls, so I follow the target instead of measuring it once.
  useLayoutEffect(() => {
    let raf = 0
    let seen: Element | null = null
    let offset = NaN
    let shown = ''
    const follow = () => {
      raf = requestAnimationFrame(follow)
      const el = step.target ? document.querySelector(`[data-tour="${step.target}"]`) : null
      // Content that loads above the target pushes it down, so I bring it back whenever its place in the page changes.
      const now = el ? Math.round(el.getBoundingClientRect().top + (el.closest('.main')?.scrollTop ?? 0)) : NaN
      if (el && (el !== seen || now !== offset)) {
        seen = el
        offset = now
        el.scrollIntoView({ block: 'start', behavior: 'instant' })
      }
      if (!card.current) return
      const size = { w: innerWidth, h: innerHeight }
      const top = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bar')) || 0
      const r = el?.getBoundingClientRect()
      const box = { w: card.current.offsetWidth, h: card.current.offsetHeight }
      const hole = fit(r ? visible({ x: r.x, y: r.y, w: r.width, h: r.height }, size, top) : null, box, size, top)
      const at = place(hole, box, size, top)
      const key = JSON.stringify([hole, at])
      if (key !== shown) {
        shown = key
        setView({ hole, at })
      }
    }
    follow()
    return () => cancelAnimationFrame(raf)
  }, [i, step.target])

  // The card is hidden until it is measured, and a hidden button cannot take the focus.
  const ready = view !== null
  useEffect(() => next.current?.focus({ preventScroll: true }), [i, ready])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') forward()
      else if (e.key === 'ArrowLeft') back()
      else if (e.key === 'Escape') onEnd()
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  })

  return (
    <div className={`tour ${view?.hole ? '' : 'plain'}`}>
      {view?.hole && <div className="tour-hole" style={{ left: view.hole.x, top: view.hole.y, width: view.hole.w, height: view.hole.h }} />}
      {view?.at.arrow && (
        <svg className="tour-arrow" aria-hidden="true">
          <defs>
            <marker id="tour-tip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M1 1L9 5L1 9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </marker>
          </defs>
          <path d={view.at.arrow} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#tour-tip)" />
        </svg>
      )}
      <div
        key={i}
        ref={card}
        className="tour-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="tour-title"
        aria-describedby="tour-text"
        style={{ left: view?.at.x ?? 0, top: view?.at.y ?? 0, visibility: view ? 'visible' : 'hidden' }}
      >
        <span className="faint small">{t('{n} из {total}', { n: i + 1, total: all.length })}</span>
        <h2 id="tour-title">{step.title}</h2>
        <p id="tour-text">{step.text}</p>
        <div className="row">
          {!last && (
            <button className="btn ghost sm" onClick={onEnd}>
              {t('Пропустить')}
            </button>
          )}
          <span className="grow" />
          {i > 0 && (
            <button className="btn" onClick={back}>
              {t('Назад')}
            </button>
          )}
          <button ref={next} className="btn primary" onClick={forward}>
            {last ? t('Понятно') : t('Далее')}
          </button>
        </div>
      </div>
    </div>
  )
}
