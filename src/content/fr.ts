// Every text a visitor reads or hears, in French. Components read it from here and never copy a
// value. The password and the hiding place are not here: they stay on the server (secret.ts).

export const content = {
  lang: 'fr',
  meta: {
    title: 'La Gardienne des Secrets',
    description: 'Un secret bien gardé, réservé à une seule sorcière.',
  },
  title: 'La Gardienne des Secrets',
  subtitle: 'Accès réservé à Noémie',
  keeper: {
    name: 'Dame Oki',
    portraitAlt: 'Portrait d’une chatte rousse à l’air malicieux',
    petLabel: 'Caresser Dame Oki',
  },
  intro: [
    'Miaou… Tiens, tiens. Noémie.\nJe t’attendais.',
    'Je suis Dame Oki la Magnifique, Archiduchesse des Croquettes, Souveraine du Canapé et gardienne des secrets de cette maison.\nOui, moi. Tu croyais vraiment que je dormais toute la journée ?',
    'Quelque chose a été caché pour toi, et je sais où.\nMais une gardienne digne de ce nom ne parle pas sans mot de passe.',
    'Écoute bien, je ne le dirai qu’une fois (enfin, autant de fois que tu voudras).',
  ],
  next: 'Continuer',
  riddle:
    'Je ne suis pas une clé, pourtant j’ouvre les portes.\nUne élève studieuse me souffla, en première année,\ndevant une serrure qu’il ne fallait pas forcer.\nBaguette levée, dis-moi tout haut :\nquel sortilège suis-je ?',
  answer: {
    label: 'Murmure le mot de passe à Dame Oki',
    submit: 'Prononcer',
  },
  wrong: [
    'Pfff. Même une souris aurait trouvé.',
    'Non. Indice : c’est un sortilège, et il déverrouille.',
    'Toujours pas. Il compte neuf lettres.',
    'Allons… Il commence par un A et finit par un A.',
  ],
  wrongSuffix: 'Je répète l’énigme dans un instant…',
  failed: 'Mrrr… Ma mémoire me joue un tour. Redis-le-moi dans un instant.',
  win: 'Ronron… Bien joué, sorcière.\nJe tiens parole. Et ne froisse pas mes coussins.',
  reveal: {
    heading: 'Ce que tu cherches t’attend',
  },
  pets: ['Mrrp ?', 'Miaou.', 'Prrrt…', 'Pas les oreilles !', 'Hé, je travaille.'],
} as const

export type Content = typeof content
