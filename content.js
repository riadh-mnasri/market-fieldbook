const amf = 'https://www.amf-france.org/fr/espace-epargnants/'
export const lessons = [
  {
    id: 'budget', title: 'Préparer son budget', time: 6,
    sections: [
      ['Partir d’un objectif', 'Écrivez la somme visée et la date à laquelle elle devra être disponible. Une dépense certaine et proche demande un capital disponible et stable. Un horizon de plusieurs années donne davantage de temps pour traverser une baisse, sans garantir une récupération.'],
      ['Calculer ce que vous pouvez investir', 'Partez de vos revenus nets et retirez les dépenses courantes, les échéances de dettes et les provisions pour dépenses irrégulières. Constituez une réserve accessible, adaptée à la stabilité de vos revenus. Comparez aussi le coût certain d’une dette chère au rendement incertain d’un placement.'],
      ['Mesurer sa capacité à perdre', 'Si 4 000 € en actions chutent de 40 %, il reste 2 400 €. Demandez-vous si vous pourriez tenir votre plan sans devoir vendre à ce moment-là. Distinguez votre réaction émotionnelle du besoin réel de récupérer l’argent.']
    ],
    example: 'Lina a 6 000 € disponibles, dont 4 000 € pour un déménagement dans dix mois. Elle met cette somme à l’écart et examine sa réserve de précaution avant de déterminer sa capacité d’investissement.',
    question: 'Quel argent examiner en priorité pour un placement en actions ?', choices: ['Le loyer du mois prochain', 'L’épargne disponible pour un objectif lointain, après la réserve', 'Le budget d’un achat certain dans dix mois'], answer: 1,
    feedback: 'Une vente imposée par une échéance proche peut transformer une baisse en perte réalisée.',
    source: ['AMF · Cadrer son projet', amf + 'savoir-bien-investir/cadrer-son-projet/risques-et-rendements-des-placements/connaissez-vous-vraiment-les-risques-des-differents-placements-financiers']
  },
  {
    id: 'marche', title: 'Comprendre le marché', time: 7,
    sections: [
      ['Action, obligation et indice', 'Une action représente une part d’entreprise. Une obligation représente une dette, dont le remboursement dépend notamment de la solvabilité de l’émetteur. Un indice mesure l’évolution d’un groupe de titres selon des règles définies. Il sert de référence.'],
      ['D’où vient le cours ?', 'Sur le marché secondaire, les acheteurs et les vendeurs proposent des prix. Le cours de la dernière transaction peut différer du prix auquel vous pouvez acheter ou vendre. L’écart entre le meilleur prix d’achat et le meilleur prix de vente est appelé spread.'],
      ['Comment apparaît un gain ?', 'Le rendement total combine la variation de valeur et les distributions. Une action peut monter, baisser ou perdre toute sa valeur. Les dividendes sont variables et leur détachement s’accompagne généralement d’un ajustement du cours, toutes choses égales par ailleurs.']
    ],
    example: 'Une action achetée 100 € vaut ensuite 107 € et a distribué 2 €. Le rendement total est de 9 % avant frais et impôts. Si le cours vaut 89 €, le rendement est de −9 % malgré le dividende.',
    question: 'Un cours passe de 100 € à 95 € et verse 2 € de dividende. Quel rendement brut ?', choices: ['+2 %', '−5 %', '−3 %'], answer: 2,
    feedback: '(95 + 2 − 100) ÷ 100 = −3 %. Une distribution peut accompagner un rendement négatif sur la période.',
    source: ['AMF · Investir en actions cotées', amf + 'comprendre-les-produits-financiers/actions-obligations/actions/investir-en-actions-cotees-en-bourse']
  },
  {
    id: 'risque', title: 'Mesurer risque et rendement', time: 8,
    sections: [
      ['Distinguer les risques', 'La volatilité mesure l’ampleur des variations. Une perte peut aussi être durable, par exemple après une faillite. La liquidité mesure la facilité à vendre sans trop déplacer le prix. Le risque de change peut modifier le résultat en euros.'],
      ['Regarder le pouvoir d’achat', 'Le rendement réel correspond à (1 + rendement net nominal) ÷ (1 + inflation) − 1. Comparez des rendements calculés sur des durées identiques et demandez-vous s’ils incluent les dividendes, les frais et la fiscalité.'],
      ['Comprendre les rendements composés', 'Les pourcentages s’appliquent à la valeur du moment. Une hausse de 20 % suivie d’une baisse de 20 % transforme 100 € en 96 €. La performance passée donne un contexte historique. Le rendement futur reste incertain.']
    ],
    example: 'Avec un rendement net nominal de 4 % et 3 % d’inflation, le pouvoir d’achat progresse d’environ 0,97 %. Essayez de retrouver cet ordre de grandeur dans l’atelier sur un an, sans versement.',
    question: 'Après une baisse de 50 %, combien faut-il gagner pour retrouver sa valeur initiale ?', choices: ['50 %', '100 %', '25 %'], answer: 1,
    feedback: 'Le capital passe de 100 à 50. Ajouter 50 à une base de 50 exige une hausse de 100 %.',
    source: ['AMF · Rendement et risque des actions', amf + 'savoir-bien-investir/cadrer-son-projet/rendement-et-risque-des-placements-en-actions-0']
  },
  {
    id: 'etf', title: 'Lire la fiche d’un ETF', time: 10,
    sections: [
      ['Identifier l’exposition', 'Un ETF est un fonds coté. Beaucoup cherchent à suivre un indice. Commencez par son nom exact et son code ISIN, puis lisez l’indice, ses pays, ses secteurs et ses plus grandes positions. Un ETF thématique peut être concentré malgré de nombreux titres.'],
      ['Comparer deux fonds', 'Dans le document d’informations clés (DIC) et la fiche du fonds, comparez le niveau de risque, les frais courants, la réplication physique ou synthétique, la capitalisation ou distribution des revenus et l’éligibilité au compte. La réplication synthétique utilise un contrat d’échange et comporte un risque de contrepartie.'],
      ['Vérifier comment il se négocie', 'Regardez l’écart achat-vente, le prix de la part et la place de cotation. La devise de cotation en euros peut coexister avec une exposition à des devises étrangères. Comparez aussi l’écart entre les performances du fonds et de son indice sur une base comparable.']
    ],
    example: 'Deux ETF suivent le même indice. L’un distribue les revenus et l’autre les réinvestit dans le fonds. Pour comparer leurs performances, utilisez des données qui tiennent compte des distributions.',
    question: 'Quel élément renseigne le mieux sur la diversification d’un ETF ?', choices: ['Le prix d’une part', 'La devise de cotation', 'La composition et les pondérations de l’indice'], answer: 2,
    feedback: 'La répartition des titres révèle les concentrations par entreprise, secteur, pays et devise.',
    source: ['AMF · Comprendre les ETF', amf + 'comprendre-les-produits-financiers/placements-collectifs/trackers-etf']
  },
  {
    id: 'action', title: 'Évaluer une action', time: 10,
    sections: [
      ['Comprendre l’activité', 'Lisez le rapport annuel. Identifiez les clients, les sources de revenus, la concurrence et les risques. Suivez le chiffre d’affaires, les marges et les flux de trésorerie sur plusieurs exercices. Les bénéfices comptables et le cash disponible peuvent diverger.'],
      ['Lire le bilan et le prix', 'Comparez la dette, la trésorerie et la capacité à rembourser. Le PER divise le cours par le bénéfice par action. Comparez-le à des entreprises proches et à l’historique, en tenant compte de la croissance, des marges, de la dette et des bénéfices exceptionnels. Le PER est peu informatif quand le bénéfice est négatif.'],
      ['Écrire une hypothèse vérifiable', 'Décrivez pourquoi l’activité pourrait mieux ou moins bien évoluer que ce que le prix semble intégrer. Écrivez un scénario défavorable et les faits qui vous feraient revoir votre analyse. Limitez l’exposition à une seule entreprise selon votre plan.']
    ],
    example: 'À 40 € et 2 € de bénéfice par action, le PER est de 20. Si le bénéfice tombe à 1 € avec un cours identique, il passe à 40. Un bénéfice exceptionnel peut donc rendre le titre trompeusement bon marché.',
    question: 'Un PER faible garantit-il que l’action est bon marché ?', choices: ['Oui, dans tous les secteurs', 'Non, les bénéfices peuvent être temporaires ou baisser', 'Oui, si l’entreprise verse un dividende'], answer: 1,
    feedback: 'Il faut examiner la qualité et la pérennité des bénéfices, ainsi que les risques de l’entreprise.',
    source: ['AMF · Être un actionnaire vigilant', amf + 'savoir-bien-investir/etre-un-actionnaire-individuel/etre-un-actionnaire-vigilant']
  },
  {
    id: 'allocation', title: 'Construire un portefeuille', time: 8,
    sections: [
      ['Répartir selon l’objectif', 'L’allocation fixe le poids de chaque type de placement. Les actions peuvent soutenir une recherche de croissance à long terme. Les obligations peuvent aussi baisser, notamment quand les taux montent ou que la solvabilité se dégrade. La poche disponible sert les dépenses proches.'],
      ['Repérer les doublons', 'Regardez les titres détenus sous chaque fonds. Deux fonds avec des noms différents peuvent détenir les mêmes grandes positions. Diversifier réduit le risque de concentration, en gardant une exposition aux baisses générales.'],
      ['Prévoir l’entretien', 'Définissez une fréquence de revue et des seuils de rééquilibrage. De nouveaux versements peuvent renforcer la poche qui a pris du retard. Avant de vendre, examinez les frais et les conséquences fiscales. Des versements réguliers étalent les points d’entrée et le capital reste exposé au marché.']
    ],
    example: 'Une répartition fictive de 60 % en actions et 40 % en autres placements passe à 70/30 après une hausse. Un nouveau versement dans la deuxième poche peut rapprocher la répartition de la cible.',
    question: 'Deux ETF détiennent beaucoup des mêmes entreprises. Quel est le risque ?', choices: ['Une concentration masquée', 'Une garantie de performance', 'La disparition automatique des dividendes'], answer: 0,
    feedback: 'La diversification dépend des expositions sous-jacentes. Il faut examiner les pondérations cumulées.',
    source: ['AMF · Diversifier ses placements', amf + 'savoir-bien-investir/conseils-pratiques/diversifier-ses-placements']
  },
  {
    id: 'comptes', title: 'Choisir entre PEA et CTO', time: 8,
    sections: [
      ['Le PEA en France', 'Le PEA classique accueille certains titres éligibles et possède un plafond de versements. En règle générale, un retrait avant cinq ans entraîne la clôture, avec des exceptions. Après cinq ans, les gains retirés sont généralement exonérés d’impôt sur le revenu et les prélèvements sociaux restent applicables. Vérifiez les règles en vigueur.'],
      ['Le compte-titres ordinaire', 'Le CTO peut donner accès à un univers plus large selon le courtier. Pour un résident fiscal français, renseignez-vous sur l’imposition des dividendes et des plus-values réalisées, la compensation des moins-values et les éventuelles obligations déclaratives liées à un courtier étranger.'],
      ['Comparer le service complet', 'Vérifiez l’entité juridique et son autorisation dans les registres officiels. Comparez courtage, garde, change, frais de transfert, places disponibles et documents fiscaux. Vérifiez l’ISIN et l’éligibilité avant de verser des fonds si le choix de l’enveloppe en dépend.']
    ],
    example: 'Pour un ordre de 100 €, une commission fixe de 2 € représente 2 % du montant dès l’achat. Le même coût sur 500 € représente 0,4 %. Vérifiez également les tarifs de vente et les frais récurrents.',
    question: 'Que faut-il vérifier avant de choisir le PEA pour acheter un ETF précis ?', choices: ['Son éligibilité au PEA et sa disponibilité chez le courtier', 'Uniquement le prix affiché', 'Que son rendement futur soit garanti'], answer: 0,
    feedback: 'Un ETF accessible en CTO peut être indisponible ou inéligible au PEA.',
    source: ['Service Public · Règles du PEA', 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2385']
  },
  {
    id: 'ordres', title: 'Passer un ordre', time: 7,
    sections: [
      ['Relire le ticket', 'Vérifiez le compte, l’ISIN, le sens achat ou vente, la quantité, le type d’ordre, la durée de validité, la place, les frais et le montant total. Contrôlez le solde disponible et le prix de la part.'],
      ['Choisir la limite ou le marché', 'Un ordre à cours limité fixe le maximum à payer à l’achat ou le minimum à recevoir à la vente. Il peut rester sans exécution ou être partiellement rempli. Un ordre au marché privilégie l’exécution et peut traverser plusieurs prix disponibles.'],
      ['Contrôler après envoi', 'Consultez le statut, le prix moyen, les frais et le reliquat. Un ordre en attente peut être exécuté pendant une demande d’annulation. Vérifiez le statut avant toute nouvelle saisie pour éviter un doublon. Conservez l’avis d’opéré.']
    ],
    example: 'Vous achetez cinq parts à cours limité à 50 €. Trois parts sont proposées à 50 €, puis cinq à 52 €. Le carnet fictif de l’atelier permet de voir ce qui s’exécute.',
    question: 'Votre limite d’achat est de 50 € et la meilleure offre vaut 51 €. Que se passe-t-il ?', choices: ['L’ordre achète à 51 €', 'L’ordre ne s’exécute pas à ce prix', 'Le courtier baisse automatiquement le prix du vendeur'], answer: 1,
    feedback: 'Un ordre à cours limité n’achète qu’au prix maximal fixé ou à un prix inférieur.',
    source: ['AMF · Acheter et vendre un titre', amf + 'comprendre-les-marches-financiers/les-ordres-de-bourse/acheter-et-vendre-un-titre-cote-en-bourse']
  },
  {
    id: 'discipline', title: 'Tenir son plan et éviter les pièges', time: 8,
    sections: [
      ['Éviter les produits mal compris', 'Le levier peut amplifier les pertes. Les ETF à levier quotidien peuvent s’écarter fortement, sur plusieurs jours, du multiple attendu à partir de la variation de l’indice. Les CFD, options et ventes à découvert exigent des connaissances spécifiques et une compréhension des pertes possibles.'],
      ['Vérifier les offres', 'Méfiez-vous des rendements garantis élevés, de l’urgence et des demandes de virement vers un tiers. Retrouvez le prestataire dans les registres officiels et vérifiez ses coordonnées indépendamment du lien reçu. Une usurpation peut utiliser le nom d’une société autorisée.'],
      ['Garder une trace de vos choix', 'Écrivez la raison de chaque achat, le montant, les frais et les conditions qui justifieraient un changement. Revoyez périodiquement l’allocation et le plan lors des changements de vie. Une baisse, une annonce ou un gain récent peuvent pousser à agir trop vite.']
    ],
    example: 'Après une baisse, Nadia consulte sa réserve, son horizon et son allocation. Elle vérifie si les hypothèses de son plan ont changé avant de décider quoi faire.',
    question: 'Une personne vous promet 3 % par mois et exige un virement aujourd’hui. Que faire ?', choices: ['Envoyer une petite somme pour tester', 'Se fier au logo officiel', 'Suspendre le virement et vérifier les coordonnées et l’autorisation par des sources officielles'], answer: 2,
    feedback: 'Les promesses de gains et l’urgence sont des signaux d’alerte. Les fraudeurs peuvent usurper une identité autorisée.',
    source: ['AMF · Attention aux arnaques', amf + 'proteger-son-epargne']
  }
]
export const terms = {
  Action: 'Part du capital d’une entreprise.',
  Allocation: 'Répartition du patrimoine investi entre différentes catégories de placements.',
  Capitalisation: 'Réinvestissement des revenus dans un fonds ou croissance d’un capital par accumulation des gains.',
  CTO: 'Compte-titres ordinaire, support de détention de titres financiers.',
  Courtage: 'Commission facturée pour certaines transactions.',
  DIC: 'Document d’informations clés présentant notamment les risques, les scénarios et les coûts d’un produit.',
  Dividende: 'Part des sommes distribuées par une entreprise à ses actionnaires.',
  'Effet de levier': 'Mécanisme qui amplifie l’exposition et peut accroître les gains comme les pertes.',
  ETF: 'Fonds négocié en bourse, souvent conçu pour suivre un indice.',
  Indice: 'Mesure de l’évolution d’un panier de valeurs selon des règles déterminées.',
  Inflation: 'Hausse générale du niveau des prix, qui réduit le pouvoir d’achat d’une somme donnée.',
  ISIN: 'Identifiant international d’un titre financier.',
  Liquidité: 'Facilité avec laquelle un titre peut être échangé sans déplacement important du prix.',
  Obligation: 'Titre de dette émis par un État, une entreprise ou une autre organisation.',
  PEA: 'Plan d’épargne en actions, enveloppe française réservée aux titres éligibles.',
  PER: 'Rapport entre le cours d’une action et son bénéfice par action.',
  'Plus-value': 'Gain lié à la hausse du prix d’un actif. La vente réalise le gain.',
  Rééquilibrage: 'Ajustement des positions pour se rapprocher de la répartition cible.',
  'Rendement réel': 'Rendement ajusté de l’inflation.',
  Spread: 'Écart entre le meilleur prix proposé à l’achat et à la vente.',
  Volatilité: 'Mesure statistique de l’amplitude des variations d’un placement.'
}
export const checklist = [
  'Mon objectif, mon échéance et ma réserve de précaution sont définis.',
  'Je peux expliquer le produit, son exposition et ses risques.',
  'Je connais le coût du produit, de l’ordre, du change et du compte.',
  'J’ai vérifié le courtier, l’ISIN et l’éligibilité du titre.',
  'J’ai simulé un ordre et vérifié le montant total.',
  'J’ai écrit ma réaction prévue en cas de forte baisse.'
]
