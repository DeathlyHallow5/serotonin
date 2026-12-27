import type { UtteranceKind } from '@shared/types'

export interface Classification {
  kind: UtteranceKind
  /** high ⇒ may auto-trigger; low ⇒ shown as «Возможный вопрос» only. */
  confidence: 'high' | 'low'
}

// «Как вы» is small talk only when nothing but the greeting follows: «Как вы?», «Как вы себя чувствуете?», «How are you, John?».
// With anything else it opens a real question: «Как вы тестируете API?».
const GREETING_ENDS = String.raw`\s*(?:$|[.?!]|,(?:\s*[^\s,]+){1,2}\s*[.?!]?$)`
// The same goes for «Как у вас дела?»: «Как у вас дела с покрытием тестами?» is a question.
const HOW_ARE_YOU_FORMS = [
  String.raw`(?<!\p{L})как (?:(?:сегодня |сейчас )?у (?:вас|тебя)(?: (?:сегодня|сейчас|там))?|ваши|твои) дела(?: (?:сегодня|сейчас|вообще))?`,
  String.raw`(?<!\p{L})як (?:(?:сьогодні |зараз )?у (?:вас|тебе)(?: (?:сьогодні|зараз|там))?|ваші|твої) справи(?: (?:сьогодні|зараз|взагалі))?`,
  String.raw`\bhow are you(?: all| guys| both| everyone)?(?: doing| feeling| going| holding up| getting on)?(?: today| tonight| now| so far| over there| these days| this (?:morning|afternoon|evening))?`,
  String.raw`(?<!\p{L})как (?:вы|ты)(?: (?:сегодня|сейчас|там|сами|сам|сама|вообще))?(?: (?:себя чувствуете|себя чувствуешь|чувствуете себя|чувствуешь себя|поживаете|поживаешь|добрались|добрался|доехали|доехал|отдохнули|провели (?:выходные|время|отпуск)))?(?: (?:сегодня|сейчас|там))?`,
  String.raw`(?<!\p{L})як (?:ви|ти)(?: (?:сьогодні|зараз|там|самі|взагалі))?(?: (?:себе почуваєте|себе почуваєш|почуваєтесь|почуваєтеся|почуваєшся|почуваєте себе|поживаєте|поживаєш|дісталися|дістались|доїхали|відпочили|провели (?:вихідні|час|відпустку)))?(?: (?:сьогодні|зараз|там))?`,
  String.raw`(?<!\p{L})jak (?:się (?:pan |pani |państwo )?(?:dzisiaj |dziś )?(?:ma|masz|macie|mają|miewa|miewasz|czuje|czujesz|czujecie|czują)(?: pan| pani| państwo)?|(?:panu |pani |ci )?(?:minął|mija|minęła|minęły) (?:dzień|weekend|tydzień|urlop|podróż|droga|święta)|leci)(?: dzisiaj| dziś)?`,
  String.raw`(?<!\p{L})co (?:tam )?(?:słychać(?: u (?:pana|pani|państwa|ciebie|was))?|u (?:pana|pani|państwa|ciebie|was)(?: słychać)?)`
]
const HOW_ARE_YOU = HOW_ARE_YOU_FORMS.map((r) => new RegExp(r + GREETING_ENDS, 'u'))

const SMALL_TALK = [
  ...HOW_ARE_YOU,
  /\b(can you hear me|hear me ok|nice to meet|thank(s| you)|good (morning|afternoon|evening)|hello|hi there)\b/,
  /(как дела(?!\p{L}| со? )|меня слышно|слышите меня|приятно познакомиться|спасибо|добрый (день|вечер)|доброе утро|привет|здравствуйте)/u,
  /(як справи(?!\p{L}| (з|із|зі) )|мене чути|чуєте мене|приємно познайомитися|дякую|добрий (день|вечір)|доброго ранку|привіт|вітаю)/u,
  /(?<!\p{L})((dobrze )?(mnie|nas) (dobrze )?(słychać|widać)|(słychać|widać) (mnie|nas)|(słyszy|słyszysz|słyszycie|widzi|widzisz|widzicie) (pan |pani )?(mnie|nas)|miło (mi )?(pana |panią |państwa |cię |was )?poznać|dziękuję|dzięki|dzień dobry|dobry wieczór|cześć|witam)(?!\p{L})/u
]

const FOLLOW_UP = [
  /^(and |so |but )?(why|what about|what if|how so|for example|such as|can you elaborate|elaborate|go deeper|tell me more|more details|in what way)\b/,
  /^(а |и |но )?(почему|зачем|что если|а если|например|подробнее|можно подробнее|раскройте|раскрой|поясните|в каком смысле|а как|а что)(?!\p{L})/u,
  /^(а |і |але )?(чому|навіщо|що якщо|а якщо|наприклад|детальніше|можна детальніше|розкрийте|поясніть|в якому сенсі|а як|а що)(?!\p{L})/u,
  /^(a |i |ale )?(dlaczego|czemu|po co|co jeśli|co jeżeli|co gdy|co z|na przykład|dokładniej|bardziej szczegółowo|więcej szczegółów|(proszę |możesz |może pan |może pani )?(rozwinąć|rozwiń|doprecyzować|doprecyzuj)|w jakim sensie|a jak|a co)(?!\p{L})/u
]

const CODING = [
  /\b(write (a|the) (function|method|class|query|program)|implement|leetcode|algorithm|time complexity|space complexity|big o|refactor|debug this|reverse a|binary tree|linked list)\b/,
  /(напишите|напиши|реализуйте|реализуй) (функцию|метод|класс|запрос|алгоритм|код)|алгоритм|сложность (по времени|алгоритма)|асимптотик|связный список|бинарное дерево/,
  /(напишіть|напиши|реалізуйте|реалізуй) (функцію|метод|клас|запит|алгоритм|код)|алгоритм|складність|зв'язаний список|бінарне дерево/,
  /(napisz|napisać|zaimplementuj|zaimplementować) (mi |nam )?(prostą |prosty |proste )?(funkcję|metodę|klasę|zapytanie|algorytm|kod|program|skrypt)|algorytm|złożoność (obliczeniow|czasow|pamięciow)|lista (jednokierunkowa|dwukierunkowa|wiązana)|drzewo binarne/
]

const SCREEN = [
  /\b(on (the|my|your) screen|i('m| am) sharing|this code|look at (this|the code)|in this snippet|what does this (code|function) do)\b/,
  /(на экране|я расшарил|посмотрите на (код|экран)|этот код|в этом фрагменте|что делает (этот|эта) )/,
  /(на екрані|подивіться на (код|екран)|цей код|у цьому фрагменті|що робить (цей|ця) )/,
  /(?<!\p{L})(na ekranie|udostępniam ekran|(spójrz|spojrzeć|popatrz|popatrzeć) na (ten |mój )?(kod|ekran)|ten kod|w tym fragmencie|co robi (ten|ta|to))(?!\p{L})/u
]

// «Do tej pory pracowałem w banku» begins with a Polish preposition, not with the English verb.
const LEAD_EN =
  /^(what|why|how|when|where|which|who|whom|whose|is|are|do(?!.*(?:[ąćęłńśźż]| (?:tej|tego|tych|pracy|jest|mnie|na|w|z) ))|does|did|can|could|would|will|should|have|has|tell me|explain|describe|walk me through|give me|share|talk about|compare|define)\b/
const LEAD_RU =
  /^(что|чем|почему|зачем|как|когда|где|куда|откуда|какой|какая|какое|какие|каким|каких|кто|кого|сколько|расскажите|расскажи|объясните|объясни|опишите|опиши|приведите|приведи|поделитесь|сравните|можете|можешь|могли бы|есть ли|был ли|была ли|были ли|назовите|чего)(?!\p{L})/u
const LEAD_UK =
  /^(що|чим|чому|навіщо|як|коли|де|куди|звідки|який|яка|яке|які|яким|яких|хто|кого|скільки|розкажіть|розкажи|поясніть|поясни|опишіть|опиши|наведіть|наведи|поділіться|порівняйте|можете|можеш|чи|назвіть)(?!\p{L})/u
// What the user is asked to do, in the forms of address of a Polish interview: «opisz», «proszę opisać», «niech pan opisze».
const ORDER_PL = String.raw`opowiedz(?:cie)?|wyjaśnij(?:cie)?|wytłumacz(?:cie)?|opisz(?:cie)?|podaj(?:cie)?|porównaj(?:cie)?|wymień(?:cie)?|omów(?:cie)?|przedstaw(?:cie)?|zdefiniuj|podziel się|powiedz(?:cie)? (?:mi|nam|coś|proszę)|proszę (?:mi |nam |krótko |teraz |coś )*(?:opowiedzieć|wyjaśnić|wytłumaczyć|opisać|podać|porównać|wymienić|omówić|przedstawić|powiedzieć|zdefiniować|o (?:przykład|opis|wyjaśnienie|porównanie))|niech (?:pan|pani) (?:mi |nam |krótko )*(?:opowie|wyjaśni|wytłumaczy|opisze|poda|porówna|wymieni|omówi|przedstawi|powie)`
const CAN_YOU_PL = String.raw`(?:czy )?(?:możesz|możecie|mógłbyś|mogłabyś|(?:może|mógłby|mogłaby) (?:pan|pani)|(?:pan|pani) może) (?:mi |nam |krótko |coś )*(?:opowiedzieć|wyjaśnić|wytłumaczyć|opisać|podać|porównać|wymienić|omówić|przedstawić|powiedzieć)`
// «Co więcej», «jak mówiłem», «kiedy pracowałem w banku», «na co dzień» go on with a story.
const MY_PAST_PL = String.raw`(?!.{0,30}(?:łem|łam|liśmy|łyśmy)(?!\p{L}))`
const ASK_WORD_PL = String.raw`(?:co(?!-| (?:więcej|prawda|najmniej|najwyżej|do|jakiś|gorsza|ciekawe)(?!\p{L}))|jak(?! (?:mówi|wspomn|powiedział|widać|wiadomo|zwykle|zawsze|najbardziej|najszybciej|najlepiej|dla mnie|na razie|dotąd|już))|kiedy)(?!\p{L})${MY_PAST_PL}|czym|czemu|czego|dlaczego|gdzie|skąd|jaki|jaka|jakie|jakich|jakim|jakimi|jaką|kto|kogo|ile|czy|po co|(?:na|w|o|z|do|od|za|dla|pod) (?:czym|czego|co(?! dzień)|jaki|jakie|jaką|jakiej|jakiego|jakim|jakimi|jakich|ile|kim)|(?:po|przy|przez) (?:jaki|jakie|jaką|jakim|jakiej|jakich|ile)`
const LEAD_PL = new RegExp(`^(?:${ORDER_PL}|${CAN_YOU_PL}|${ASK_WORD_PL})(?!\\p{L})`, 'u')
const LEADS = [LEAD_EN, LEAD_RU, LEAD_UK, LEAD_PL]
const EMBEDDED_ASK =
  /\b(i('d| would) like to (know|hear)|i('m| am) curious|tell us)\b|(хотел(ось)? бы (узнать|услышать)|интересно,? (как|что|почему))|(хотів би (дізнатися|почути)|цікаво,? (як|що|чому))|((chciał(a)?bym|chcielibyśmy) (się )?(dowiedzieć|usłyszeć|zapytać|spytać|wiedzieć)|(ciekawi|interesuje) (mnie|nas),? (jak|co|czy|dlaczego|jakie))/

// An order to write code; unlike CODING it does not match a phrase that only mentions an algorithm.
const CODING_ORDER = /^(write|implement|refactor|debug|reverse|напишите|напиши|реализуйте|реализуй|напишіть|реалізуйте|реалізуй|(proszę )?(napisać|zaimplementować)|napisz|zaimplementuj)(?!\p{L})/u
// Russian «ли» as the second word marks a yes/no question without «?» from ASR.
const LI_PARTICLE = /^\S+ ли(?!\p{L})/u

export function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[«»"“”„]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

// The patterns below backtrack, so on a text of no natural length they would take quadratic time.
const MAX_JUDGED = 2000

/** The beginning of a phrase, with the question mark it ends with. */
function judged(raw: string): string {
  const t = normalize(raw)
  if (t.length <= MAX_JUDGED) return t
  return t.slice(0, MAX_JUDGED) + (t.endsWith('?') ? '?' : '')
}

// A greeting or thanks may come before a question or after it; what is left of the phrase then decides what it is.
const THANKS = String.raw`(?:спасибо(?: большое| огромное| вам| тебе| за (?:ответ|рассказ|пояснение|уточнение))*|благодарю(?: вас)?|дякую(?: вам| тобі| за (?:відповідь|розповідь))*|thank you(?: very much| so much)?(?: for (?:that|sharing|(?:the|your) answer))?|thanks(?: a lot| so much)?(?: for (?:that|sharing|(?:the|your) answer))?|(?:dziękuję|dziękujemy|dzięki)(?: bardzo| serdecznie| panu| pani| ci| wielkie| za (?:odpowiedź|wyjaśnienie|opowieść))*)`
const GREETING = String.raw`(?:здравствуйте|здравствуй|привет|приветствую|добрый (?:день|вечер)|доброе утро|доброго дня|приятно познакомиться|рад(?:а|ы)? знакомству|привіт|вітаю|добрий (?:день|вечір)|доброго (?:дня|ранку|вечора)|приємно познайомитися|hello|hi|hey|good (?:morning|afternoon|evening)|(?:it's |it is )?nice to meet you(?: too)?|dzień dobry(?: panu| pani| państwu)?|dobry wieczór|cześć|hej|witam(?:y)?(?: pana| panią| państwa| cię| was| serdecznie)*|miło (?:mi |nam )?(?:pana |panią |państwa |cię |was )?poznać)`
const FILLER = String.raw`(?:да|ага|ну|так(?! как)|хорошо|отлично|(?:понятно|ясно|зрозуміло)(?=[.!]|,? (?:спасибо|дякую))|окей|большое|огромное|всем|ещё раз|еще раз|коллеги|дуже|щиро|добре|гаразд|чудово|усім|колеги|dobrze|dobra|świetnie|super|tak(?! jak)|(?:rozumiem|jasne)(?=[.!]|,? (?:dziękuję|dzięki))|bardzo|jeszcze raz|wszystkim|yes|yeah|ok|okay|great|good|well|so|alright|right|there|everyone|again)`
const COURTESY = new RegExp(String.raw`^(?:(?:${THANKS}|${GREETING}|${FILLER})(?!\p{L})[\s,.!;:—–-]*)+`, 'u')
const COURTESY_WORD = new RegExp(String.raw`(?<!\p{L})(?:${THANKS}|${GREETING})(?!\p{L})`, 'u')
const THANKS_WORD = new RegExp(String.raw`(?<!\p{L})${THANKS}(?!\p{L})`, 'u')
const COURTESY_TAIL = new RegExp(String.raw`[\s,.!]+(?:заранее |заздалегідь |z góry )?${THANKS}(?=[\s.!?]*$)`, 'u')
const ADDRESS = /^\p{L}+(?: \p{L}+)?\s*[,.!]\s*/u

// What people ask each other around a greeting, and turns of phrase that only look like a question.
const SOCIAL = [
  ...HOW_ARE_YOU,
  /\b(hear|see) (me|us|my)\b|\b(you|we) ready\b|when(ever)? you(’re|'re| are) ready|\b(shall|can|could|should) we (start|begin|move on|go on)\b|\bgood time\b|give me (a|one) (sec|second|minute|moment)|share (your|the) screen|how(’s|'s| is) (it going|everything|your day|life)|how have you been|how are things|how do you do\W*$|how was your (day|week|weekend|trip|flight)|what(’s|'s| is) up\b|\bhave a (nice|good|great|lovely)|everything (ok|okay|fine|good|alright)\W*$|^(what an?|how (nice|lovely|great|good|interesting|wonderful)) /,
  /слыш(но|ите|ишь)(?!\p{L})|(меня|нас|экран) вид(но|ите|ишь)|вид(но|ите|ишь) (меня|нас|(мой |наш )?экран)|готов(ы|а)?( ли( вы| ты)?)?( (начать|начинать|приступить|к (интервью|собеседованию|разговору)))?[\s.?!]*$|удобно( ли)?( вам)?( сейчас)? (говорить|общаться|разговаривать)|можете( сейчас)? говорить|можем (начинать|начать|приступать)|как( у (вас|тебя))?( ваши)? (дела|жизнь|настроение|самочувствие)(?!\p{L}| со? )|как (прошли|прошёл|прошел) (выходные|день|отпуск)|(добрались|доехали)[\s.?!]*$|что нового[\s.?!]*$|вс[её] (в порядке|хорошо|нормально)[\s.?!]*$|обращаться|чем (могу|можем) помочь|^как (раз|всегда|обычно|скажете|договаривались|приятно|хорошо)(?!\p{L})|экраном/u,
  /(чути|чуєте|чуєш)(?!\p{L})|(мене|нас|екран) видно|(видно|бачите|бачиш) (мене|нас|(мій |наш )?екран)|готов(і|ий|а)( (почати|починати|до (інтерв['’ʼ]?ю|співбесіди|розмови)))?[\s.?!]*$|зручно( вам)?( зараз)? (говорити|спілкуватися|розмовляти)|можемо (починати|почати)|як( у (вас|тебе))?( ваші)? (справи|життя|настрій)(?!\p{L}| (з|із|зі) )|як (минули|пройшли|минув|пройшов) (вихідні|день|відпустка)|(дісталися|дістались|доїхали)[\s.?!]*$|що нового[\s.?!]*$|все (гаразд|добре|в порядку)[\s.?!]*$|звертатися|^як (раз|завжди|зазвичай|скажете|домовлялися|приємно|добре)(?!\p{L})|екраном/u,
  /(?<!\p{L})((mnie|nas|ekran) (dobrze )?(słychać|widać)|(słychać|widać) (mnie|nas|(mój )?ekran)|(słyszy|słyszysz|słyszycie|widzi|widzisz|widzicie) (pan |pani )?(mnie|nas|(mój )?ekran)|możemy (zaczynać|zacząć|przejść dalej)|w czym (mogę|możemy) pomóc)(?!\p{L})|gotow[yia]( (zacząć|zaczynać|do rozmowy))?[\s.?!]*$|wszystko (w porządku|dobrze|ok|okej)[\s.?!]*$|jak (podróż|droga|dojazd|samopoczucie)(?!\p{L})|(dojechał|dotarł)(a|eś|aś)?( pan| pani)?[\s.?!]*$/u
]

const ORDER_WORDS =
  /^(tell (me|us)|explain|describe|walk (me|us) through|give (me|us) an example|share|talk about|compare|define|расскажите|расскажи|объясните|объясни|опишите|опиши|приведите|приведи|поделитесь|сравните|назовите|розкажіть|розкажи|поясніть|поясни|опишіть|опиши|наведіть|наведи|поділіться|порівняйте|назвіть)(?!\p{L})/u
const ORDER = new RegExp(`^(?:${ORDER_WORDS.source.slice(1)}|(?:${ORDER_PL})(?!\\p{L}))`, 'u')
// Without «?» I take only the question words that rarely start anything else: «когда будет время, посмотрю», «какой рассказ» do.
const ASKS_ALONE_WORDS =
  /^(why|how|what|which|who|почему|зачем|как|чем|сколько|чому|навіщо|як|чим|скільки|что такое|що таке|(can|could|would|will|do|did|have|are) you|(можете|могли бы вы?|можешь) (рассказать|объяснить|описать|привести|назвать|пояснить|сравнить)|(можете|могли б ви?|можеш) (розповісти|пояснити|описати|навести|назвати|порівняти)|есть ли|чи)(?!\p{L})/u
const ASKS_ALONE = new RegExp(`${ASKS_ALONE_WORDS.source}|${LEAD_PL.source}`, 'u')

// A greeting that is itself a question, with a real one behind it: «Как дела? Расскажите о себе». Without a stop after «как вы» it may be
// the real one: «Как вы, будучи лидом, проводите код-ревью?»
const ORDER_NEXT = `(?=${ORDER.source.slice(1)})`
const CALLED = String.raw`(?:, ?\p{L}+(?: \p{L}+)?)??`
const PLEASANTRY = new RegExp(
  '^(?:' +
    String.raw`(?:ну |а |and |so )?(?:${HOW_ARE_YOU_FORMS.join('|')})${CALLED}(?:\s*[.?!]+\s*|\s*,\s*${ORDER_NEXT}|(?<=you)\s+${ORDER_NEXT})` +
    '|' +
    String.raw`(?:ну |а |and |so )?(?:` +
    [
      String.raw`как (?:(?:ваш[аеи]|тво[иёея]|у вас|у тебя) )?(?:дела|жизнь|настроение|самочувствие)(?: у (?:вас|тебя))?(?: сегодня| сейчас)?`,
      String.raw`как (?:вы )?(?:поживаете|добрались|доехали)`,
      String.raw`як (?:(?:ваш[іе]?|тво[єї]|у вас|у тебе) )?(?:справи|життя|настрій|самопочуття)(?: у (?:вас|тебе))?(?: сьогодні| зараз)?`,
      String.raw`як (?:ви )?(?:поживаєте|дісталися|дісталис[ья]|доїхали)|як ся маєте`,
      String.raw`how(?:['’]s| is) (?:it going|everything|your day(?: going)?)(?: today)?|how are things(?: going)?|how do you do|how have you been`,
      String.raw`jak (?:(?:pana|pani|twoje) )?(?:podróż|droga|dojazd|samopoczucie)`
    ].join('|') +
    String.raw`)(?:\s*[.?!,;:—–-]+\s*|\s+${ORDER_NEXT})` +
    ')',
  'u'
)
// More of the same, which a greeting may go on with.
const SMALLER_TALK = /(?<!\p{L})(погода(?!\p{L})|семь[яюи]|сім['’ʼ]?[яїю]|устал|втомил|отдохнул|відпочил|выспал|виспал|дорог[аеу](?!\p{L})|ча[йюя](?!\p{L})|кофе|кави(?!\p{L})|zmęczon|(?<!\p{L})(?:pogod[aęy]|rodzin[aęy]|kaw[aęy]|herbat[aęy])(?!\p{L}))|\b(the weather|your family|tired|jet ?lag|find us|coffee|tea)\b/u
const MAX_SENTENCES = 4

// «No to jak…», «a teraz proszę…»: these words exist in English too, so they go only when a Polish question follows.
const POLISH_LINK = new RegExp(`^(?:(?:a teraz|i teraz|no to|no|teraz|więc|dobrze|dobra)[, ]+)+(?=${LEAD_PL.source.slice(1)})`, 'u')

/** The question behind a greeting that is itself one. */
function askBehindPleasantry(t: string): string | null {
  let s = t
  let greeted = false
  for (let more = true; more; ) {
    const next = s.replace(COURTESY, '').replace(PLEASANTRY, () => ((greeted = true), ''))
    more = next !== s
    s = next
    // «Здравствуйте, Иван, как дела?»
    if (!more && !greeted && ADDRESS.test(s)) {
      s = s.replace(ADDRESS, '')
      more = PLEASANTRY.test(s)
    }
  }
  if (!greeted) return null
  const sentences = s.replace(COURTESY_TAIL, '').split(/(?<=[.!?])\s+/)
  for (let i = 0; i < Math.min(sentences.length, MAX_SENTENCES); i++) {
    const rest = sentences.slice(i).join(' ')
    for (const s of ADDRESS.test(rest) ? [rest, rest.replace(ADDRESS, '')] : [rest]) {
      if ([...SOCIAL, SMALLER_TALK].some((r) => r.test(s))) continue
      const n = words(s)
      const last = i === sentences.length - 1
      if (ORDER.test(s) || CODING_ORDER.test(s) || SCREEN.some((r) => r.test(s))) return s
      if (n >= 2 && FOLLOW_UP.some((r) => r.test(s))) return s
      if (n >= 3 && (ASKS_ALONE.test(s) || LI_PARTICLE.test(s) || EMBEDDED_ASK.test(s))) return s
      if (last && /\?\s*$/.test(s) && n >= (LEADS.some((r) => r.test(s)) ? 3 : 4)) return s
    }
  }
  return null
}

/** The question of a phrase that opens or ends with a courtesy; null when there is nothing but courtesy in it. */
function askBesideCourtesy(t: string): string | null {
  return askBesidePlainCourtesy(t) ?? askBehindPleasantry(t)
}

function askBesidePlainCourtesy(t: string): string | null {
  const lead = COURTESY.exec(t)?.[0] ?? ''
  const opens = COURTESY_WORD.test(lead)
  const whole = opens ? t.slice(lead.length) : t
  const rest = whole.replace(COURTESY_TAIL, '')
  if (!opens && rest === whole) return null
  const thanks = THANKS_WORD.test(lead)
  const endsQ = /\?\s*$/.test(t)
  const asks = (phrase: string, addressed = false): string | null => {
    const s = phrase.replace(/^(?:(?:а|и|ну|но|і|та|але|теперь|тогда|тепер|and|so|but|then|now) )+(?=\p{L})(?!если |якщо |(?:как|что|як|що) (?:насч[её]т|же|тогда|если|якщо|щодо))/u, '').replace(POLISH_LINK, '')
    const n = words(s)
    if (SOCIAL.some((r) => r.test(s))) return null
    const question =
      (endsQ && (n >= 3 || LEADS.some((r) => r.test(s)))) ||
      ORDER.test(s) ||
      CODING_ORDER.test(s) ||
      (n >= 2 && FOLLOW_UP.some((r) => r.test(s))) ||
      (n >= 3 && (ASKS_ALONE.test(s) || (!thanks && !addressed && /^(что (вы|ты)|що (ви|ти))(?!\p{L})/u.test(s)))) ||
      (n >= 3 && (LI_PARTICLE.test(s) || EMBEDDED_ASK.test(s))) ||
      SCREEN.some((r) => r.test(s))
    return question ? s : null
  }
  const direct = asks(rest)
  if (direct || !ADDRESS.test(rest)) return direct
  // «Спасибо, понял, как это работает» is no question, unlike «Здравствуйте, Иван, как это работает».
  const addressed = rest.replace(ADDRESS, '')
  return endsQ || !thanks || ORDER.test(addressed) ? asks(addressed, true) : null
}

/** What a phrase is judged by: without its opener, and without a greeting that a question stands beside. */
function essence(t: string): string {
  return askBesideCourtesy(t) ?? stripOpener(t)
}

function words(text: string): number {
  return text.split(/\s+/).filter(Boolean).length
}

function stripOpener(t: string): string {
  return t.replace(/^(ok(ay)?|so|well|alright|хорошо|ладно|итак|так|окей|добре|гаразд|отже|dobrze|dobra|okej|świetnie|więc|zatem)[, ]+/, '').replace(POLISH_LINK, '')
}

/** A new question by its own words. A «?» alone is not enough: the rest of a question that was cut in two ends with it as well. */
export function startsQuestion(raw: string): boolean {
  const { kind, confidence } = classify(raw)
  if (confidence !== 'high' || (kind !== 'question' && kind !== 'coding_task')) return false
  const s = essence(judged(raw))
  return [...LEADS, LI_PARTICLE, EMBEDDED_ASK, CODING_ORDER].some((r) => r.test(s))
}

export function classify(raw: string): Classification {
  const t = judged(raw)
  const n = words(t)
  if (n === 0) return { kind: 'unknown', confidence: 'low' }
  const endsQ = /\?\s*$/.test(t)
  const asked = askBesideCourtesy(t)
  const stripped = asked ?? stripOpener(t)
  if (!asked && n <= 8 && SMALL_TALK.some((r) => r.test(stripped))) return { kind: 'small_talk', confidence: 'high' }
  if (FOLLOW_UP.some((r) => r.test(stripped))) return { kind: 'follow_up', confidence: endsQ || n >= 2 ? 'high' : 'low' }
  if (SCREEN.some((r) => r.test(stripped))) return { kind: 'screen_reference', confidence: 'high' }
  if (CODING.some((r) => r.test(stripped))) return { kind: 'coding_task', confidence: 'high' }

  const lead = LEADS.some((r) => r.test(stripped))
  const liParticle = LI_PARTICLE.test(stripped)
  if (endsQ && n >= 3) return { kind: 'question', confidence: 'high' }
  if ((lead || liParticle) && n >= 4) return { kind: 'question', confidence: 'high' }
  if (EMBEDDED_ASK.test(stripped) && n >= 5) return { kind: 'question', confidence: 'high' }
  if (endsQ || lead || liParticle) return { kind: 'question', confidence: 'low' }
  if (n < 3) return { kind: 'unknown', confidence: 'low' }
  return { kind: 'statement', confidence: 'high' }
}

export function isExpandRequest(raw: string): boolean {
  const t = normalize(raw)
  return /\b(repeat|say (it|that) again|more detail|elaborate|expand)\b|(повтори|раскрой|подробнее|разверни)|(повтори|розкрий|детальніше|розгорни)|(powtórz|rozwiń|dokładniej|więcej szczegółów|bardziej szczegółowo)/.test(t)
}

/** Character-trigram Dice coefficient: robust to ASR word-boundary noise and morphology. */
export function similarity(a: string, b: string): number {
  const ga = trigrams(normalize(a))
  const gb = trigrams(normalize(b))
  if (!ga.size || !gb.size) return 0
  let inter = 0
  for (const [g, c] of ga) inter += Math.min(c, gb.get(g) ?? 0)
  let total = 0
  for (const c of ga.values()) total += c
  for (const c of gb.values()) total += c
  return (2 * inter) / total
}

function trigrams(s: string): Map<string, number> {
  const clean = ` ${s.replace(/[^\p{L}\p{N} ]/gu, '')} `
  const m = new Map<string, number>()
  for (let i = 0; i + 3 <= clean.length; i++) {
    const g = clean.slice(i, i + 3)
    m.set(g, (m.get(g) ?? 0) + 1)
  }
  return m
}
