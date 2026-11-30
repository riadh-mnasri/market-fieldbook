import { mountPractice } from './practice.js'
import { lessons, terms, checklist } from './content.js'
import { projectCapital, simulateOrder } from './models.js'

const get = id => document.getElementById(id)
const storageKey = 'market-fieldbook-v1'
const state = { done: [], checked: [], plan: {}, practice: { answers: [], corrected: false }, last: lessons[0].id }

try {
  const saved = JSON.parse(localStorage.getItem(storageKey))
  if (saved) {
    if (Array.isArray(saved.done)) state.done = lessons.filter(lesson => saved.done.includes(lesson.id)).map(lesson => lesson.id)
    if (Array.isArray(saved.checked)) state.checked = saved.checked
    if (Array.isArray(saved.practice?.answers)) state.practice = saved.practice
    if (saved.plan && typeof saved.plan === 'object') state.plan = saved.plan
    if (lessons.some(lesson => lesson.id === saved.last)) state.last = saved.last
  }
} catch {
  get('storage-note').textContent = 'Le stockage est indisponible. Téléchargez votre plan pour le conserver.'
}

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state))
  } catch {
    get('storage-note').textContent = 'Le stockage est indisponible. Téléchargez votre plan pour le conserver.'
  }
}

function updateProgress() {
  get('progress').max = lessons.length
  get('progress').value = state.done.length
  get('progress-label').textContent = `${state.done.length} / ${lessons.length} leçons terminées`
  get('resume').textContent = state.done.length === lessons.length ? 'Revoir le parcours' :
    state.done.length || state.last !== lessons[0].id ? 'Reprendre le parcours' : 'Commencer le parcours'
  const resumeLesson = state.done.includes(state.last) ? lessons.find(lesson => !state.done.includes(lesson.id)) : null
  get('resume').href = '#lecon-' + (resumeLesson?.id ?? state.last)
}

let current = state.last
const compact = window.matchMedia('(max-width: 740px)')
const syllabus = get('syllabus')
function fitSyllabus() {
  syllabus.open = !compact.matches
}
fitSyllabus()
compact.addEventListener('change', fitSyllabus)

function renderLesson() {
  const index = lessons.findIndex(lesson => lesson.id === current)
  const lesson = lessons[index]
  get('lessons').innerHTML = lessons.map((entry, position) =>
    `<a href="#lecon-${entry.id}" ${entry.id === current ? 'aria-current="page"' : ''}><span class="ordinal">${String(position + 1).padStart(2, '0')}</span><span>${entry.title}${state.done.includes(entry.id) ? ' <span aria-label="terminée">✓</span>' : ''}</span></a>`
  ).join('')
  const completed = state.done.includes(current)
  get('lesson').innerHTML = `
    <p class="kicker">LEÇON ${index + 1} · ${lesson.time} MIN</p><h3>${lesson.title}</h3>
    <div class="lesson-copy">${lesson.sections.map(([title, text]) => `<section><h4>${title}</h4><p>${text}</p></section>`).join('')}</div>
    <div class="case"><strong>En pratique</strong><p>${lesson.example}</p></div>
    ${lesson.id === 'risque' ? '<p class="practice-link"><a href="#growth">Tester un scénario dans le simulateur de capital</a></p>' : ''}
    ${lesson.id === 'ordres' ? '<p class="practice-link"><a href="#order">Essayer cet ordre dans le carnet fictif</a></p>' : ''}
    <p class="source"><a href="${lesson.source[1]}">${lesson.source[0]}</a></p>
    <form id="quiz"><fieldset class="quiz"><legend>${lesson.question}</legend>
    ${lesson.choices.map((choice, position) => `<label><input required type="radio" name="answer" value="${position}"> ${choice}</label>`).join('')}
    <button>Vérifier ma réponse</button><p class="feedback" id="feedback" role="status"></p></fieldset></form>
    <div class="lesson-actions"><span id="completion">${completed ? '✓ Leçon terminée' : 'Répondez correctement pour terminer la leçon.'}</span>
    ${index + 1 < lessons.length ? `<a href="#lecon-${lessons[index + 1].id}">Leçon suivante</a>` : '<a href="#carnet">Ouvrir mon carnet</a>'}</div>`
  get('quiz').addEventListener('submit', event => {
    event.preventDefault()
    const answer = Number(new FormData(event.currentTarget).get('answer'))
    const correct = answer === lesson.answer
    get('feedback').textContent = correct ? `Bonne réponse. ${lesson.feedback}` : 'Réessayez après avoir relu l’exemple.'
    if (correct && !state.done.includes(current)) {
      state.done.push(current)
      save()
      updateProgress()
      get('completion').textContent = '✓ Leçon terminée'
      get('lessons').querySelector('[aria-current] > span:last-child').insertAdjacentHTML('beforeend', ' <span aria-label="terminée">✓</span>')
    }
  })
}

function followRoute() {
  const match = lessons.find(lesson => location.hash === '#lecon-' + lesson.id)
  if (!match) return
  if (compact.matches) syllabus.open = false
  current = match.id
  state.last = current
  save()
  renderLesson()
  updateProgress()
  const article = get('lesson')
  article.tabIndex = -1
  article.focus({ preventScroll: true })
  article.scrollIntoView({ block: 'start' })
}

window.addEventListener('hashchange', followRoute)
document.addEventListener('click', event => {
  const link = event.target.closest('a')
  if (link?.hash.startsWith('#lecon-') && link.hash === location.hash && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
    event.preventDefault()
    followRoute()
  }
})
renderLesson()
updateProgress()
followRoute()

const money = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 2 })
const euros = value => money.format(value)
const growth = get('growth')
function renderGrowth() {
  const inputs = Object.fromEntries([...new FormData(growth)].map(([key, value]) => [key, Number(value)]))
  const { nominal, contributed, real } = projectCapital(inputs)
  get('growth-result').innerHTML = `<p>Sommes versées · ${euros(contributed)}</p><p><strong>Capital final estimé · ${euros(nominal)}</strong></p><p>Gain ou perte nominale · ${euros(nominal - contributed)}</p><p>En euros d’aujourd’hui · ${euros(real)}</p>`
}
growth.addEventListener('submit', event => {
  event.preventDefault()
  renderGrowth()
})
renderGrowth()

const order = get('order')
const limit = order.elements.limit
order.elements.kind.addEventListener('change', () => {
  const useLimit = order.elements.kind.value === 'limit'
  get('limit-label').hidden = !useLimit
  limit.disabled = !useLimit
  get('order-result').textContent = ''
})
order.addEventListener('submit', event => {
  event.preventDefault()
  const quantity = order.elements.quantity.valueAsNumber
  const { filled, subtotal, fee, remaining } = simulateOrder({ quantity, limit: limit.disabled ? Infinity : limit.valueAsNumber })
  get('order-result').innerHTML = filled
    ? `<p><strong>${filled} part(s) sur ${quantity} au prix moyen de ${euros(subtotal / filled)}.</strong></p><p>Total avec courtage · ${euros(subtotal + fee)}. Solde · ${euros(500 - subtotal - fee)}.</p><p>${remaining} part(s) sans exécution dans cet instantané.</p>`
    : '<p>Aucune offre au prix demandé. Aucune part achetée et aucun frais.</p>'
})

mountPractice(get('practice'), get('practice-results'), {
  ...state.practice,
  save(answers, corrected) {
    state.practice = { answers, corrected }
    save()
  }
})

const plan = get('plan')
for (const field of ['goal', 'budget', 'rules']) {
  plan.elements[field].value = typeof state.plan[field] === 'string' ? state.plan[field] : ''
}
plan.addEventListener('submit', event => event.preventDefault())
plan.addEventListener('input', () => {
  state.plan = Object.fromEntries(new FormData(plan))
  save()
})
get('checklist').innerHTML = checklist.map((item, index) =>
  `<label class="check"><input type="checkbox" value="${index}" ${state.checked.includes(index) ? 'checked' : ''}> ${item}</label>`
).join('')
get('checklist').addEventListener('change', () => {
  state.checked = [...get('checklist').querySelectorAll('input:checked')].map(input => Number(input.value))
  save()
})
get('download').addEventListener('click', () => {
  const labels = ['Objectif et date', 'Budget et réserve', 'Allocation et règles']
  const notes = ['goal', 'budget', 'rules'].map((key, index) => labels[index] + '\n' + plan.elements[key].value)
  const checks = checklist.map((item, index) => (state.checked.includes(index) ? '[x] ' : '[ ] ') + item)
  const text = ['Mon plan d’investissement', ...notes, 'Avant mon premier ordre\n' + checks.join('\n'), 'Copyright © 2026 Riadh MNASRI · Stock Market Starter'].join('\n\n')
  const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'mon-plan-stock-market-starter.txt'
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
})

const normalize = value => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim()
const glossary = Object.entries(terms).sort(([first], [second]) => first.localeCompare(second, 'fr'))
const empty = document.createElement('p')
empty.setAttribute('role', 'status')
empty.hidden = true
empty.textContent = 'Aucun terme ne correspond à cette recherche.'
get('terms').after(empty)
function renderTerms() {
  const query = normalize(get('search').value)
  const matches = glossary.filter(([word, definition]) => normalize(word + ' ' + definition).includes(query))
  get('terms').innerHTML = matches.map(([word, definition]) => `<div><dt>${word}</dt><dd>${definition}</dd></div>`).join('')
  empty.hidden = matches.length > 0
}
get('search').addEventListener('input', renderTerms)
renderTerms()
