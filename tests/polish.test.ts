import { describe, expect, it } from 'vitest'
import { isHallucination } from '../src/main/asr/whisper'
import { buildPrompt, detectLang } from '../src/main/context/prompt'
import { Bm25Index, type Chunk } from '../src/main/context/retrieval'
import { classify, isExpandRequest, startsQuestion } from '../src/main/session/detector'
import type { Profile } from '../src/shared/types'

describe('Polish questions', () => {
  // Speech recognition often leaves the question mark out.
  it.each([
    'Co to jest SQL injection',
    'Czym różni się proces od wątku',
    'Jak testujesz API w swoich projektach',
    'Jak działa cross-site scripting',
    'Proszę opowiedzieć o swoim doświadczeniu',
    'Proszę krótko opisać ostatni projekt',
    'Niech pan opowie o sobie',
    'Czy może pani wyjaśnić, czym jest CSRF',
    'Mógłby pan porównać REST i GraphQL',
    'Opisz architekturę swojego projektu',
    'Jakie zna pan metody uwierzytelniania',
    'W jaki sposób zabezpieczyłby pan formularz logowania',
    'Na czym polega atak typu man in the middle',
    'No to jak zabezpieczyć taką aplikację',
    'Dzień dobry, proszę opowiedzieć o sobie',
    'Dziękuję. Czym jest indeks w bazie danych',
    'Dzień dobry, jak się pan ma? Proszę opowiedzieć o swoim doświadczeniu',
    'Chciałbym się dowiedzieć, jak wygląda u was proces testowania',
    'Co robi middleware w Express?'
  ])('«%s» is a question', (q) => {
    const { kind, confidence } = classify(q)
    expect(['question', 'follow_up', 'coding_task']).toContain(kind)
    expect(confidence).toBe('high')
  })

  it.each(['Dzień dobry', 'Dzień dobry, jak się pan ma?', 'Czy mnie słychać?', 'Czy dobrze mnie słychać?', 'Słyszy mnie pan?', 'Co słychać?', 'Miło pana poznać', 'Dziękuję bardzo', 'Cześć, co u ciebie?'])(
    '«%s» is small talk',
    (q) => expect(classify(q)).toEqual({ kind: 'small_talk', confidence: 'high' })
  )

  it.each([
    'Do tej pory pracowałem w banku jako tester',
    'Na co dzień pracuję jako programista backend',
    'Jak już mówiłem, robimy testy automatyczne',
    'Kiedy pracowałem w banku, pisałem testy',
    'Co więcej, mamy własną infrastrukturę w chmurze',
    'Nasza firma zajmuje się bezpieczeństwem aplikacji',
    'Dziękuję, rozumiem, jak to działa'
  ])('«%s» is not a question', (q) => expect(['statement', 'small_talk']).toContain(classify(q).kind))

  it('tells follow-ups, coding tasks and requests to expand', () => {
    expect(classify('A dlaczego nie Redis?')).toEqual({ kind: 'follow_up', confidence: 'high' })
    expect(classify('A co z bezpieczeństwem')).toEqual({ kind: 'follow_up', confidence: 'high' })
    expect(classify('Proszę napisać funkcję, która odwraca listę').kind).toBe('coding_task')
    expect(isExpandRequest('Możesz powiedzieć dokładniej')).toBe(true)
    expect(startsQuestion('Co to jest deadlock i jak go uniknąć')).toBe(true)
  })

  it('leaves English questions with «do» alone', () => {
    expect(classify('Do you have experience with Kubernetes').kind).toBe('question')
    expect(classify('Do we need an index here').kind).toBe('question')
  })

  it('judges a long phrase quickly', () => {
    for (const w of ['dzień dobry ', 'jak się pan ma ', 'proszę ', 'no to ', 'co ']) {
      const t0 = performance.now()
      classify(w.repeat(5000))
      expect(performance.now() - t0).toBeLessThan(500)
    }
  })
})

describe('Polish answers', () => {
  it.each([
    ['Co to jest SQL injection', 'pl'],
    ['Czym jest REST API?', 'pl'],
    ['Prosze opisac swoj projekt', 'pl'],
    ['Wyjaśnij Docker', 'pl'],
    ['What is SQL injection?', 'en'],
    ['How did you work with the team in Łódź?', 'en'],
    ['Do you have experience with Kubernetes?', 'en'],
    ['Explain CSRF', 'en'],
    ['Что такое SQL-инъекция?', 'ru'],
    ['Що таке SQL-ін’єкція?', 'uk']
  ])('«%s» → %s', (q, lang) => expect(detectLang(q)).toBe(lang))

  const profile: Profile = { id: 'p', name: 'p', preset: 'backend', style: 'natural', notes: '' }
  const prompt = (question: string, answerLang: 'auto' | 'pl') =>
    buildPrompt({ question, kind: 'say', profile, answerLang, transcript: [], earlierQuestions: [], knowledge: [] }).messages[0].content

  it('asks the model for Polish, by the question or by the setting', () => {
    expect(prompt('Co to jest SQL injection', 'auto')).toContain('Answer in Polish')
    expect(prompt('What is SQL injection?', 'pl')).toContain('Answer in Polish')
    expect(prompt('Co to jest SQL injection', 'auto')).toContain('[brak w CV]')
  })
})

describe('Polish documents and speech', () => {
  const chunk = (id: string, text: string): Chunk => ({ id, documentId: 'd', docName: 'cv', kind: 'cv', section: '', text })

  it('finds a word in another form, and an English CV by a Polish question', () => {
    const index = new Bm25Index([
      chunk('pl', 'Największy projekt: sklep internetowy dla klienta z Krakowa'),
      chunk('en', 'Tuned PostgreSQL queries and replication'),
      chunk('other', 'Certified first aid instructor')
    ])
    expect(index.search('Proszę opowiedzieć o swoich projektach', 3)[0]?.chunk.id).toBe('pl')
    expect(index.search('Jak używał pan PostgreSQL?', 3)[0]?.chunk.id).toBe('en')
  })

  it('drops the phantom subtitles whisper makes from silence, not real thanks', () => {
    expect(isHallucination('Napisy stworzone przez społeczność Amara.org')).toBe(true)
    expect(isHallucination('Dziękuję za oglądanie!')).toBe(true)
    expect(isHallucination('Dziękuję za odpowiedź.')).toBe(false)
  })
})
