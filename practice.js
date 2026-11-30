const exercises = [
  {
    title: 'Faire le tri dans son épargne',
    lesson: 'budget',
    context: 'Camille dispose de 6 000 €. Elle prévoit une dépense certaine de 2 000 € dans six mois et veut conserver une réserve disponible de 3 000 €, distincte de cette dépense. Le solde pourrait servir un objectif à douze ans.',
    question: 'Quel montant peut-elle au maximum examiner pour ce projet à long terme ?',
    choices: ['6 000 €', '1 000 €', '4 000 €'],
    answer: 1,
    explanation: '6 000 − 2 000 − 3 000 = 1 000 €. Ce solde est un plafond dans cet exemple. Camille peut investir moins ou attendre selon le risque qu’elle peut supporter.'
  },
  {
    title: 'Comparer deux fiches d’ETF',
    lesson: 'etf',
    context: 'Camille cherche une exposition diversifiée en actions dans son PEA. Les deux fiches ci-dessous sont fictives. Les indices et les codes de démonstration servent uniquement à l’exercice.',
    productComparison: true,
    question: 'Quelle fiche correspond le mieux à l’exposition et à l’enveloppe recherchées ?',
    choices: ['Atlas Monde', 'Focus Tech', 'Les deux, car les deux fonds cotent en euros'],
    answer: 0,
    explanation: 'Atlas Monde couvre davantage d’entreprises et de secteurs et sa fiche fictive indique une éligibilité au PEA. La cotation en euros ne détermine ni cette éligibilité ni le risque de change. Dans une fiche réelle, vérifiez l’ISIN, le DIC et l’éligibilité de la part exacte chez le courtier.'
  },
  {
    title: 'Chiffrer le coût',
    lesson: 'comptes',
    context: 'Camille examine un achat de 500 € d’Atlas Monde. Les frais courants du fonds sont de 0,25 % par an. Le courtier indique 1 € pour cet achat fictif. On suppose une valeur moyenne stable de 500 € sur l’année. Le spread, la fiscalité et les frais de vente sont exclus.',
    question: 'Combien représentent approximativement les frais courants et la commission d’achat la première année ?',
    choices: ['1 €', '1,25 €', '2,25 €'],
    answer: 2,
    explanation: '0,25 % de 500 € vaut 1,25 €. Avec 1 € de commission à l’achat, le total illustratif est de 2,25 €. Les frais courants sont intégrés dans la valeur du fonds.'
  },
  {
    title: 'Préparer un ordre',
    lesson: 'ordres',
    context: 'Camille veut acheter cinq parts, avec un maximum de 50 € par part hors courtage. Trois parts sont disponibles à 50 €, puis cinq à 52 €. La commission est de 1 € si l’ordre s’exécute en tout ou partie.',
    question: 'Que donne un ordre d’achat limité à 50 € dans cet instantané ?',
    choices: ['Cinq parts pour 255 € avec courtage', 'Trois parts pour 151 € avec courtage, deux sans exécution à cet instant', 'Aucune part, car les cinq ne sont pas disponibles à 50 €'],
    answer: 1,
    explanation: 'Trois parts satisfont la limite. Elles coûtent 150 € plus 1 € de courtage. Le reliquat peut rester en attente selon la validité de l’ordre.'
  },
  {
    title: 'Traverser une baisse',
    lesson: 'risque',
    context: 'Pour isoler l’effet du marché, supposez qu’un placement de 500 € chute de 30 %. Camille a toujours sa réserve, mais apprend qu’elle pourrait avoir besoin d’une partie de cet argent dans quatre mois.',
    question: 'Quelle analyse tient compte à la fois de la perte et de ce changement de situation ?',
    choices: ['Il reste 350 €. Il faut réexaminer le besoin de liquidité et le plan.', 'Il reste 470 €. La baisse est faible.', 'Il reste 350 €. Il faut acheter davantage pour récupérer la perte.'],
    answer: 0,
    explanation: '500 × 0,70 = 350 €. Le besoin d’argent plus proche change les contraintes. Vérifiez la somme et la date nécessaires, puis réévaluez la part qui peut rester exposée.'
  },
  {
    title: 'Décider si le moment est venu',
    lesson: 'discipline',
    context: 'Camille sait désormais chiffrer les frais et expliquer l’ETF. Elle réalise que sa réserve a déjà été entamée et qu’une nouvelle dépense pourrait l’obliger à vendre dans quelques mois.',
    question: 'Quelle décision est cohérente avec cette nouvelle information ?',
    choices: ['Investir le même montant puisque les quiz sont réussis', 'Choisir le fonds qui a récemment le plus monté', 'Reporter ou réduire l’achat et revoir le budget disponible'],
    answer: 2,
    explanation: 'La capacité à investir dépend aussi du budget, du besoin de liquidité et du risque supportable. Reporter un achat peut être une décision cohérente.'
  }
]

const comparison = `
  <div class="product-comparison">
    <dl><div><dt>Atlas Monde</dt><dd>Code démo ATLAS</dd></div><div><dt>Indice</dt><dd>1 000 entreprises de plusieurs pays et secteurs</dd></div><div><dt>Frais courants</dt><dd>0,25 % par an</dd></div><div><dt>Réplication et revenus</dt><dd>Synthétique, capitalisation</dd></div><div><dt>Compte et cotation</dt><dd>Éligible PEA dans l’exercice, coté en euros</dd></div></dl>
    <dl><div><dt>Focus Tech</dt><dd>Code démo FOCUS</dd></div><div><dt>Indice</dt><dd>40 entreprises d’un même secteur</dd></div><div><dt>Frais courants</dt><dd>0,15 % par an</dd></div><div><dt>Réplication et revenus</dt><dd>Physique, distribution</dd></div><div><dt>Compte et cotation</dt><dd>Inéligible PEA dans l’exercice, coté en euros</dd></div></dl>
  </div>`

export function mountPractice(form, results, store) {
  const validAnswers = exercise => Number.isInteger(exercise) && exercise >= 0 && exercise < 3
  const responses = exercises.map((_, index) => validAnswers(store.answers[index]) ? store.answers[index] : null)

  form.innerHTML = exercises.map((exercise, index) => `
    <article class="practice-step">
      <h3>${exercise.title}</h3>
      <p>${exercise.context}</p>
      ${exercise.productComparison ? comparison : ''}
      <fieldset class="quiz">
        <legend>${exercise.question}</legend>
        ${exercise.choices.map((choice, option) => `<label><input type="radio" name="step-${index}" value="${option}" ${responses[index] === option ? 'checked' : ''} required> ${choice}</label>`).join('')}
      </fieldset>
      <p class="practice-feedback" hidden></p>
    </article>`).join('') + '<button>Corriger et afficher mon bilan</button>'

  const feedback = [...form.querySelectorAll('.practice-feedback')]
  function clearResults() {
    results.hidden = true
    feedback.forEach(message => { message.hidden = true })
  }

  function showResults(moveFocus) {
    const correct = exercises.filter((exercise, index) => responses[index] === exercise.answer)
    const review = exercises.filter((exercise, index) => responses[index] !== exercise.answer)
    feedback.forEach((message, index) => {
      const exercise = exercises[index]
      const status = responses[index] === exercise.answer ? 'Bonne réponse.' : 'À revoir.'
      message.textContent = `${status} ${exercise.explanation}`
      message.hidden = false
    })
    results.innerHTML = `<h3>Mon bilan</h3><p><strong>${correct.length} sur ${exercises.length} situations comprises</strong></p>
      ${correct.length ? `<p>Situations réussies</p><ul>${correct.map(exercise => `<li>${exercise.title}</li>`).join('')}</ul>` : ''}
      ${review.length ? `<p>Leçons à revoir</p><ul>${review.map(exercise => `<li><a href="#lecon-${exercise.lesson}">${exercise.title}</a></li>`).join('')}</ul>` : ''}
      <p>Pour vérifier votre compréhension, expliquez avec vos mots ce que vous achetez, le coût total, la perte que vous pourriez subir et ce qui vous ferait changer de décision.</p>
      <a href="#carnet">Écrire mes règles dans le carnet</a>`
    results.hidden = false
    if (moveFocus) results.focus()
  }

  form.addEventListener('change', event => {
    const index = Number(event.target.name.slice(5))
    responses[index] = Number(event.target.value)
    store.save(responses, false)
    clearResults()
  })
  form.addEventListener('submit', event => {
    event.preventDefault()
    store.save(responses, true)
    showResults(true)
  })
  if (store.corrected && responses.every(validAnswers)) showResults(false)
}
