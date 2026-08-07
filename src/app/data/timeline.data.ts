import { GameTitle } from '../models/enums';
import { TimelineEvent } from '../models/timeline-event.model';

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 'heihachi-throws-kazuya',
    order: 10,
    game: GameTitle.Tekken1,
    title: 'Heihachi getta Kazuya nel burrone',
    description:
      'Per mettere alla prova la sua forza, Heihachi getta il giovane figlio Kazuya in un burrone. Kazuya sopravvive stringendo un patto con il Gene del Diavolo.',
    relatedCharacterIds: ['heihachi-mishima', 'kazuya-mishima'],
  },
  {
    id: 'first-king-of-iron-fist',
    order: 20,
    game: GameTitle.Tekken1,
    title: 'Primo King of Iron Fist Tournament',
    description:
      'Heihachi indice il primo torneo per trovare un erede degno della Mishima Zaibatsu. Kazuya lo vince e lo getta a sua volta dalla scogliera.',
    relatedCharacterIds: [
      'heihachi-mishima', 'kazuya-mishima', 'paul-phoenix', 'marshall-law',
      'nina-williams', 'king', 'yoshimitsu', 'jack', 'michelle-chang',
    ],
  },
  {
    id: 'second-king-of-iron-fist',
    order: 30,
    game: GameTitle.Tekken2,
    title: 'Secondo King of Iron Fist Tournament',
    description:
      'Heihachi, sopravvissuto alla caduta, riprende il controllo della Zaibatsu e sconfigge un Kazuya ormai corrotto dal Gene del Diavolo, dandolo per morto.',
    relatedCharacterIds: ['heihachi-mishima', 'kazuya-mishima', 'jun-kazama'],
  },
  {
    id: 'jin-birth',
    order: 40,
    title: 'Nascita di Jin Kazama',
    description: 'Dall\'incontro tra Jun Kazama e Kazuya Mishima durante il secondo torneo nasce Jin, futuro erede della saga.',
    relatedCharacterIds: ['jun-kazama', 'kazuya-mishima', 'jin-kazama'],
  },
  {
    id: 'third-king-of-iron-fist',
    order: 50,
    game: GameTitle.Tekken3,
    title: 'Terzo King of Iron Fist Tournament',
    description:
      'Dopo la scomparsa della madre, Jin viene addestrato da Heihachi ed entra nel torneo per vendicarsi di Ogre, la creatura responsabile della sua scomparsa.',
    relatedCharacterIds: ['jin-kazama', 'heihachi-mishima', 'xiaoyu-ling', 'hwoarang', 'bryan-fury'],
  },
  {
    id: 'jin-devil-gene-awakens',
    order: 60,
    game: GameTitle.Tekken4,
    title: 'Il Gene del Diavolo si risveglia in Jin',
    description:
      'Dopo la vittoria su Ogre, i poteri demoniaci ereditati dal padre si manifestano per la prima volta in Jin, spaventando lo stesso Heihachi.',
    relatedCharacterIds: ['jin-kazama', 'heihachi-mishima', 'steve-fox'],
  },
  {
    id: 'jinpachi-uprising',
    order: 70,
    game: GameTitle.Tekken5,
    title: 'La rinascita di Jinpachi Mishima',
    description:
      'Jinpachi, imprigionato per anni dal figlio Heihachi, si libera trasformato da un potere demoniaco e indice un proprio torneo.',
    relatedCharacterIds: ['jinpachi-mishima', 'heihachi-mishima', 'asuka-kazama'],
  },
  {
    id: 'jin-declares-war',
    order: 80,
    game: GameTitle.Tekken6,
    title: 'Jin dichiara guerra al mondo',
    description:
      'Preso il controllo della Mishima Zaibatsu, Jin scatena un conflitto globale in un estremo tentativo di eliminare alla radice il Gene del Diavolo.',
    relatedCharacterIds: ['jin-kazama', 'lars-alexandersson'],
  },
  {
    id: 'lars-rebellion',
    order: 90,
    game: GameTitle.Tekken6,
    title: 'La ribellione di Lars Alexandersson',
    description:
      'Lars, figlio segreto di Heihachi, dopo aver rifiutato un ordine immorale guida un gruppo di disertori della Tekken Force contro la Zaibatsu di Jin.',
    relatedCharacterIds: ['lars-alexandersson', 'heihachi-mishima', 'jin-kazama'],
  },
  {
    id: 'kazumi-revelation',
    order: 100,
    game: GameTitle.Tekken7,
    title: 'Il segreto di Kazumi Mishima',
    description:
      'Il passato di Kazumi, moglie di Heihachi e madre di Kazuya, viene rivelato: un legame nascosto con il clan Kazama e con l\'origine stessa del Gene del Diavolo.',
    relatedCharacterIds: ['kazumi-mishima', 'heihachi-mishima', 'kazuya-mishima'],
  },
  {
    id: 'heihachi-death',
    order: 110,
    game: GameTitle.Tekken7,
    title: 'La morte di Heihachi Mishima',
    description:
      'Dopo decenni di odio, Kazuya affronta e uccide Heihachi in un confronto finale che chiude simbolicamente la faida della famiglia Mishima.',
    relatedCharacterIds: ['kazuya-mishima', 'heihachi-mishima'],
  },
  {
    id: 'tekken-8-conflict',
    order: 120,
    game: GameTitle.Tekken8,
    title: 'Il conflitto finale tra Jin e Kazuya',
    description:
      'Con la Mishima Zaibatsu e la G Corporation ormai in guerra aperta, Jin affronta il padre Kazuya per porre fine, una volta per tutte, alla maledizione del Gene del Diavolo.',
    relatedCharacterIds: ['jin-kazama', 'kazuya-mishima', 'jun-kazama'],
  },
];

export function getSortedTimelineEvents(): TimelineEvent[] {
  return [...TIMELINE_EVENTS].sort((a, b) => a.order - b.order);
}
