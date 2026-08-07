import { Character } from '../models/character.model';
import { FightingStyle, GameTitle, Nationality } from '../models/enums';

export const CHARACTERS: Character[] = [
  {
    id: 'heihachi-mishima',
    name: 'Heihachi Mishima',
    aliases: ['The King of Iron Fist', 'Devil Heihachi'],
    imageUrl: '/images/characters/heihachi-mishima.jpg',
    debutGame: GameTitle.Tekken1,
    games: [
      GameTitle.Tekken1, GameTitle.Tekken2, GameTitle.Tekken3, GameTitle.TekkenTagTournament,
      GameTitle.Tekken4, GameTitle.Tekken5, GameTitle.Tekken5DR, GameTitle.Tekken6,
      GameTitle.TekkenTagTournament2, GameTitle.Tekken7,
    ],
    infobox: {
      fullName: 'Heihachi Mishima',
      birthday: '19 dicembre',
      height: '176 cm',
      weight: '101 kg',
      bloodType: 'B',
      hobby: 'Falconeria, cura dei bonsai',
      occupation: 'Ex presidente della Mishima Zaibatsu',
      nationality: Nationality.Japanese,
      fightingStyle: [FightingStyle.MishimaStyleFighting],
      stance: 'Mishima-style',
    },
    relatedCharacterIds: ['jinpachi-mishima', 'kazuya-mishima', 'kazumi-mishima', 'jin-kazama', 'lee-chaolan'],
    synopses: [
      {
        game: GameTitle.Tekken1,
        summary: 'Heihachi indice il primo King of Iron Fist Tournament per scovare un degno erede.',
        isCanonical: true,
        body: [
          'Anni prima, Heihachi aveva gettato il figlio Kazuya da una scogliera per metterne alla prova la forza, convinto che solo chi fosse sopravvissuto meritasse di ereditare la Mishima Zaibatsu.',
          'Organizza il primo torneo del Pugno di Ferro per attirare i lottatori più forti del mondo, incluso proprio Kazuya, tornato per vendicarsi.',
          'Nella finale viene sconfitto dal figlio e gettato a sua volta dalla stessa scogliera, dando inizio a una faida che segnerà l\'intera saga.',
        ],
      },
      {
        game: GameTitle.Tekken2,
        summary: 'Sopravvissuto alla caduta, Heihachi riprende il controllo della Zaibatsu.',
        isCanonical: true,
        body: [
          'Heihachi è sopravvissuto alla caduta grazie all\'intervento di un elicottero della sua stessa azienda ed è tornato a riprendersi con la forza il controllo della Mishima Zaibatsu.',
          'Indice un secondo torneo per attirare Kazuya, ormai corrotto dal Gene del Diavolo, e riesce infine a sconfiggerlo e a farlo credere morto.',
        ],
      },
      {
        game: GameTitle.Tekken7,
        summary: 'Il conflitto tra padre e figlio si conclude con la morte di Heihachi.',
        isCanonical: true,
        body: [
          'Dopo decenni di scontri, Heihachi affronta un\'ultima volta Kazuya, ormai trasformato in Devil Kazuya, in un confronto catartico che chiude la saga della famiglia Mishima.',
          'Heihachi muore per mano del figlio, ponendo simbolicamente fine al ciclo di violenza che aveva innescato lui stesso decenni prima.',
        ],
      },
    ],
  },
  {
    id: 'kazuya-mishima',
    name: 'Kazuya Mishima',
    aliases: ['Devil Kazuya'],
    imageUrl: '/images/characters/kazuya-mishima.jpg',
    debutGame: GameTitle.Tekken1,
    games: [
      GameTitle.Tekken1, GameTitle.Tekken2, GameTitle.TekkenTagTournament, GameTitle.Tekken4,
      GameTitle.Tekken5, GameTitle.Tekken5DR, GameTitle.Tekken6, GameTitle.TekkenTagTournament2,
      GameTitle.Tekken7, GameTitle.Tekken8,
    ],
    infobox: {
      fullName: 'Kazuya Mishima',
      birthday: '20 giugno',
      height: '181 cm',
      weight: '79 kg',
      bloodType: 'A',
      hobby: 'Nessuno',
      occupation: 'Presidente della G Corporation',
      nationality: Nationality.Japanese,
      fightingStyle: [FightingStyle.MishimaStyleFighting],
      stance: 'Mishima-style',
    },
    relatedCharacterIds: ['heihachi-mishima', 'kazumi-mishima', 'jun-kazama', 'jin-kazama', 'jinpachi-mishima'],
    synopses: [
      {
        game: GameTitle.Tekken1,
        summary: 'Da bambino gettato da una scogliera dal padre, Kazuya sopravvive stringendo un patto oscuro.',
        isCanonical: true,
        body: [
          'Da bambino viene gettato da Heihachi in un burrone come test di forza; sopravvive grazie a un patto con un\'entità demoniaca nota come il Gene del Diavolo.',
          'Cresciuto nell\'odio, entra nel primo torneo del Pugno di Ferro per vendicarsi del padre e sconfiggerlo in finale, gettandolo a sua volta dalla stessa scogliera.',
        ],
      },
      {
        game: GameTitle.Tekken2,
        summary: 'Alla guida della Zaibatsu, Kazuya viene infine sconfitto da Heihachi.',
        isCanonical: true,
        body: [
          'Diventato presidente della Mishima Zaibatsu, Kazuya la trasforma in un impero bellico corrotto dal potere del Gene del Diavolo che lo consuma sempre più.',
          'Heihachi, sopravvissuto alla caduta, lo affronta nel secondo torneo e lo sconfigge, gettandolo apparentemente nel cratere di un vulcano.',
        ],
      },
      {
        game: GameTitle.Tekken7,
        summary: 'Il confronto finale con Heihachi chiude decenni di odio tra padre e figlio.',
        isCanonical: true,
        body: [
          'Tornato come capo della G Corporation, Kazuya affronta un\'ultima volta Heihachi, uccidendolo e ponendo fine alla loro lunga faida.',
          'La sua rivalità si sposta quindi verso il figlio Jin, erede designato della saga e portatore anch\'egli del Gene del Diavolo.',
        ],
      },
    ],
  },
  {
    id: 'jun-kazama',
    name: 'Jun Kazama',
    imageUrl: '/images/characters/jun-kazama.jpg',
    debutGame: GameTitle.Tekken2,
    games: [GameTitle.Tekken2, GameTitle.TekkenTagTournament, GameTitle.Tekken7, GameTitle.Tekken8],
    infobox: {
      fullName: 'Jun Kazama',
      birthday: '4 marzo',
      height: '165 cm',
      weight: 'Segreto',
      bloodType: 'O',
      hobby: 'Volontariato per la protezione della fauna selvatica',
      occupation: 'Guardia forestale',
      nationality: Nationality.Japanese,
      fightingStyle: [FightingStyle.KazamaStyleMartialArts],
    },
    relatedCharacterIds: ['kazuya-mishima', 'jin-kazama'],
    synopses: [
      {
        game: GameTitle.Tekken2,
        summary: 'Jun indaga sulla Mishima Zaibatsu e incrocia il destino di Kazuya.',
        isCanonical: true,
        body: [
          'Guardia forestale sensibile alle forze soprannaturali, Jun partecipa al secondo torneo per indagare sulle attività sospette della Mishima Zaibatsu.',
          'Durante il torneo incontra Kazuya Mishima; dal loro legame nascerà, poco dopo gli eventi del torneo, il figlio Jin.',
        ],
      },
      {
        game: GameTitle.Tekken7,
        summary: 'Data per scomparsa per anni, il suo destino viene chiarito nell\'espansione della storia.',
        body: [
          'Considerata scomparsa poco dopo la nascita di Jin, la sua sorte viene approfondita anni dopo, rivelando il suo legame con le forze oscure che perseguitano la famiglia Kazama-Mishima.',
        ],
      },
    ],
  },
  {
    id: 'jin-kazama',
    name: 'Jin Kazama',
    aliases: ['Devil Jin'],
    imageUrl: '/images/characters/jin-kazama.jpg',
    debutGame: GameTitle.Tekken3,
    games: [
      GameTitle.Tekken3, GameTitle.TekkenTagTournament, GameTitle.Tekken4, GameTitle.Tekken5,
      GameTitle.Tekken5DR, GameTitle.Tekken6, GameTitle.TekkenTagTournament2, GameTitle.Tekken7, GameTitle.Tekken8,
    ],
    infobox: {
      fullName: 'Jin Kazama',
      birthday: '20 ottobre',
      height: '182 cm',
      weight: '75 kg',
      bloodType: 'O',
      hobby: 'Lettura',
      occupation: 'Ex presidente della Mishima Zaibatsu',
      nationality: Nationality.Japanese,
      fightingStyle: [FightingStyle.KazamaStyleMartialArts, FightingStyle.MishimaStyleFighting],
    },
    relatedCharacterIds: ['jun-kazama', 'kazuya-mishima', 'heihachi-mishima'],
    synopses: [
      {
        game: GameTitle.Tekken3,
        summary: 'Dopo la scomparsa della madre, Jin viene addestrato dal nonno Heihachi e cerca vendetta.',
        isCanonical: true,
        body: [
          'Cresciuto dalla madre Jun lontano dai Mishima, Jin viene addestrato nelle arti marziali della famiglia Kazama fin da piccolo.',
          'Dopo la scomparsa di Jun, si allena con il nonno Heihachi e partecipa al terzo torneo per vendicarsi di Ogre, il responsabile della sua scomparsa.',
        ],
      },
      {
        game: GameTitle.Tekken4,
        summary: 'Jin scopre di portare in sé il Gene del Diavolo e si scontra con l\'intera famiglia.',
        isCanonical: true,
        body: [
          'Dopo aver sconfitto Ogre, Jin manifesta per la prima volta i poteri del Gene del Diavolo ereditato dal padre, terrorizzando Heihachi.',
          'Diventa bersaglio sia di Heihachi che di Kazuya, entrambi interessati a impossessarsi del suo potere.',
        ],
      },
      {
        game: GameTitle.Tekken6,
        summary: 'Jin prende il controllo della Zaibatsu e scatena una guerra globale per fermare il Gene del Diavolo alla radice.',
        isCanonical: true,
        body: [
          'Impossessatosi della Mishima Zaibatsu, Jin dichiara guerra al mondo intero in un piano estremo per stanare ed eliminare la fonte del Gene del Diavolo una volta per tutte.',
          'Le sue azioni lo trasformano agli occhi del mondo nell\'antagonista principale della saga, pur mosso da intenzioni più complesse del semplice potere.',
        ],
      },
    ],
  },
  {
    id: 'devil-jin',
    name: 'Devil Jin',
    imageUrl: '/images/characters/devil-jin.jpg',
    debutGame: GameTitle.Tekken5DR,
    games: [GameTitle.Tekken5DR, GameTitle.Tekken6, GameTitle.TekkenTagTournament2, GameTitle.Tekken7, GameTitle.Tekken8],
    infobox: {
      fullName: 'Jin Kazama (forma demoniaca)',
      nationality: Nationality.Japanese,
      fightingStyle: [FightingStyle.Unknown],
      occupation: 'Manifestazione del Gene del Diavolo di Jin',
    },
    relatedCharacterIds: ['jin-kazama'],
    synopses: [
      {
        game: GameTitle.Tekken5DR,
        summary: 'La manifestazione demoniaca del Gene del Diavolo che risiede in Jin diventa giocabile a sé stante.',
        body: [
          'Devil Jin rappresenta la parte demoniaca latente in Jin Kazama, capace di emergere e agire con una volontà quasi indipendente.',
          'Appare in momenti chiave della storia come presenza inquietante che osserva, protegge o si scontra con lo stesso Jin, a seconda del momento narrativo.',
        ],
      },
    ],
  },
  {
    id: 'jinpachi-mishima',
    name: 'Jinpachi Mishima',
    imageUrl: '/images/characters/jinpachi-mishima.jpg',
    debutGame: GameTitle.Tekken5,
    games: [GameTitle.Tekken5, GameTitle.Tekken5DR],
    infobox: {
      fullName: 'Jinpachi Mishima',
      height: '191 cm',
      weight: '115 kg',
      occupation: 'Ex presidente della Mishima Zaibatsu',
      nationality: Nationality.Japanese,
      fightingStyle: [FightingStyle.MishimaStyleFighting],
    },
    relatedCharacterIds: ['heihachi-mishima', 'kazuya-mishima', 'jin-kazama'],
    synopses: [
      {
        game: GameTitle.Tekken5,
        summary: 'Rinchiuso per anni dal figlio Heihachi, Jinpachi si libera trasformato in un essere demoniaco.',
        isCanonical: true,
        body: [
          'Anni prima Heihachi aveva imprigionato il proprio padre Jinpachi per impedirgli di riprendere il controllo della Zaibatsu.',
          'Jinpachi si libera dalla prigionia ormai trasformato da un potere demoniaco, indice un torneo con la promessa di esaudire un desiderio a chi lo sconfigga, e viene infine sconfitto da Heihachi stesso.',
        ],
      },
    ],
  },
  {
    id: 'kazumi-mishima',
    name: 'Kazumi Mishima',
    imageUrl: '/images/characters/kazumi-mishima.jpg',
    debutGame: GameTitle.Tekken7,
    games: [GameTitle.Tekken7, GameTitle.Tekken8],
    infobox: {
      fullName: 'Kazumi Mishima (nata Hachijo)',
      weight: 'Segreto',
      occupation: 'Agente segreta',
      nationality: Nationality.Japanese,
      fightingStyle: [FightingStyle.KazamaStyleMartialArts],
    },
    relatedCharacterIds: ['heihachi-mishima', 'kazuya-mishima', 'jin-kazama'],
    synopses: [
      {
        game: GameTitle.Tekken7,
        summary: 'Moglie di Heihachi e madre di Kazuya, il suo passato nasconde un legame con il clan Kazama.',
        isCanonical: true,
        body: [
          'Sposatasi con Heihachi, Kazumi nasconde in realtà un legame di sangue con il clan Kazama e una missione segreta collegata al potere del Gene del Diavolo.',
          'La rivelazione del suo passato getta nuova luce sulle origini della maledizione che perseguita la famiglia Mishima per generazioni.',
        ],
      },
    ],
  },
  {
    id: 'lars-alexandersson',
    name: 'Lars Alexandersson',
    imageUrl: '/images/characters/lars-alexandersson.jpg',
    debutGame: GameTitle.Tekken6,
    games: [GameTitle.Tekken6, GameTitle.TekkenTagTournament2, GameTitle.Tekken7, GameTitle.Tekken8],
    infobox: {
      fullName: 'Lars Alexandersson',
      occupation: 'Ex comandante della Tekken Force',
      nationality: Nationality.Swedish,
      fightingStyle: [FightingStyle.Unknown],
    },
    relatedCharacterIds: ['heihachi-mishima', 'kazuya-mishima', 'jin-kazama'],
    synopses: [
      {
        game: GameTitle.Tekken6,
        summary: 'Figlio segreto di Heihachi, Lars guida una ribellione contro la Mishima Zaibatsu.',
        isCanonical: true,
        body: [
          'Scoperto essere un figlio illegittimo di Heihachi, Lars si ribella alla Zaibatsu dopo aver rifiutato un ordine ritenuto immorale.',
          'Guida un gruppo di disertori della Tekken Force, accompagnato dall\'androide Alisa Bosconovitch, per fermare la guerra scatenata da Jin.',
        ],
      },
    ],
  },
  {
    id: 'lee-chaolan',
    name: 'Lee Chaolan',
    aliases: ['Violet'],
    imageUrl: '/images/characters/lee-chaolan.jpg',
    debutGame: GameTitle.Tekken1,
    games: [
      GameTitle.Tekken1, GameTitle.Tekken2, GameTitle.Tekken4, GameTitle.Tekken5,
      GameTitle.Tekken5DR, GameTitle.Tekken6, GameTitle.Tekken7,
    ],
    infobox: {
      fullName: 'Lee Chaolan',
      occupation: 'Presidente della Violet Systems',
      nationality: Nationality.Chinese,
      fightingStyle: [FightingStyle.Unknown],
    },
    relatedCharacterIds: ['heihachi-mishima', 'kazuya-mishima'],
    synopses: [
      {
        game: GameTitle.Tekken1,
        summary: 'Figlio adottivo di Heihachi, Lee compete da sempre con Kazuya per il favore del padre.',
        isCanonical: true,
        body: [
          'Adottato da Heihachi in giovane età, Lee viene cresciuto come rivale diretto di Kazuya, in una competizione costante per l\'eredità della Zaibatsu.',
          'Partecipa al primo torneo del Pugno di Ferro spinto tanto dall\'ambizione quanto dal desiderio di dimostrare il proprio valore al padre adottivo.',
        ],
      },
    ],
  },
  {
    id: 'steve-fox',
    name: 'Steve Fox',
    imageUrl: '/images/characters/steve-fox.jpg',
    debutGame: GameTitle.Tekken4,
    games: [
      GameTitle.Tekken4, GameTitle.Tekken5, GameTitle.Tekken5DR, GameTitle.Tekken6,
      GameTitle.TekkenTagTournament2, GameTitle.Tekken7, GameTitle.Tekken8,
    ],
    infobox: {
      fullName: 'Steve Fox',
      occupation: 'Pugile professionista',
      nationality: Nationality.British,
      fightingStyle: [FightingStyle.Boxing],
    },
    relatedCharacterIds: ['nina-williams'],
    synopses: [
      {
        game: GameTitle.Tekken4,
        summary: 'Pugile in fuga dalla G Corporation, che vuole sfruttare il suo patrimonio genetico.',
        isCanonical: true,
        body: [
          'Steve entra nel torneo per sfuggire alla G Corporation, intenzionata a usare il suo sangue per esperimenti legati al Gene del Diavolo.',
          'Solo più avanti nella saga scoprirà il suo legame di sangue con l\'assassina Nina Williams.',
        ],
      },
    ],
  },
  {
    id: 'paul-phoenix',
    name: 'Paul Phoenix',
    imageUrl: '/images/characters/paul-phoenix.jpg',
    debutGame: GameTitle.Tekken1,
    games: [
      GameTitle.Tekken1, GameTitle.Tekken2, GameTitle.Tekken3, GameTitle.TekkenTagTournament,
      GameTitle.Tekken4, GameTitle.Tekken5, GameTitle.Tekken5DR, GameTitle.Tekken6,
      GameTitle.TekkenTagTournament2, GameTitle.Tekken7, GameTitle.Tekken8,
    ],
    infobox: {
      fullName: 'Paul Phoenix',
      occupation: 'Lottatore freelance',
      nationality: Nationality.American,
      fightingStyle: [FightingStyle.Judo],
    },
    relatedCharacterIds: ['marshall-law'],
    synopses: [
      {
        game: GameTitle.Tekken1,
        summary: 'Lottatore spavaldo, entra nel torneo convinto di poter battere chiunque.',
        isCanonical: true,
        body: [
          'Paul partecipa al primo torneo del Pugno di Ferro spinto solo dalla voglia di dimostrare di essere il lottatore più forte al mondo.',
          'Diventa amico rivale di Marshall Law, con cui condividerà per decenni una competizione leale fatta di rivincite e sfide.',
        ],
      },
    ],
  },
  {
    id: 'marshall-law',
    name: 'Marshall Law',
    imageUrl: '/images/characters/marshall-law.jpg',
    debutGame: GameTitle.Tekken1,
    games: [
      GameTitle.Tekken1, GameTitle.Tekken2, GameTitle.Tekken3, GameTitle.TekkenTagTournament,
      GameTitle.Tekken4, GameTitle.Tekken5, GameTitle.Tekken5DR, GameTitle.Tekken6,
      GameTitle.TekkenTagTournament2, GameTitle.Tekken7, GameTitle.Tekken8,
    ],
    infobox: {
      fullName: 'Marshall Law',
      occupation: 'Proprietario di un ristorante, insegnante di arti marziali',
      nationality: Nationality.American,
      fightingStyle: [FightingStyle.ChineseMartialArts],
    },
    relatedCharacterIds: ['paul-phoenix'],
    synopses: [
      {
        game: GameTitle.Tekken1,
        summary: 'Aspirante ristoratore, entra nel torneo per finanziare il proprio locale.',
        isCanonical: true,
        body: [
          'Law partecipa al torneo con l\'obiettivo, tanto pragmatico quanto sincero, di vincere il montepremi per aprire il proprio ristorante.',
          'La sua rivalità amichevole con Paul Phoenix diventa uno dei rapporti più duraturi e leali dell\'intera saga.',
        ],
      },
    ],
  },
  {
    id: 'nina-williams',
    name: 'Nina Williams',
    imageUrl: '/images/characters/nina-williams.jpg',
    debutGame: GameTitle.Tekken1,
    games: [
      GameTitle.Tekken1, GameTitle.Tekken2, GameTitle.Tekken3, GameTitle.TekkenTagTournament,
      GameTitle.Tekken4, GameTitle.Tekken5, GameTitle.Tekken5DR, GameTitle.Tekken6,
      GameTitle.TekkenTagTournament2, GameTitle.Tekken7, GameTitle.Tekken8,
    ],
    infobox: {
      fullName: 'Nina Williams',
      weight: 'Segreto',
      occupation: 'Assassina professionista',
      nationality: Nationality.Irish,
      fightingStyle: [FightingStyle.Aikido],
    },
    relatedCharacterIds: ['steve-fox'],
    synopses: [
      {
        game: GameTitle.Tekken1,
        summary: 'Assassina spietata, entra nel torneo con un obiettivo da eliminare.',
        isCanonical: true,
        body: [
          'Nina partecipa al primo torneo con la copertura perfetta per portare a termine un incarico come assassina professionista.',
          'La sua rivalità con la sorella Anna proseguirà per l\'intera saga, intrecciandosi con gli intrighi della Mishima Zaibatsu.',
        ],
      },
    ],
  },
  {
    id: 'king',
    name: 'King',
    imageUrl: '/images/characters/king.jpg',
    debutGame: GameTitle.Tekken1,
    games: [
      GameTitle.Tekken1, GameTitle.Tekken2, GameTitle.Tekken3, GameTitle.TekkenTagTournament,
      GameTitle.Tekken4, GameTitle.Tekken5, GameTitle.Tekken5DR, GameTitle.Tekken6,
      GameTitle.TekkenTagTournament2, GameTitle.Tekken7, GameTitle.Tekken8,
    ],
    infobox: {
      occupation: 'Lottatore professionista, gestore di un orfanotrofio',
      nationality: Nationality.Mexican,
      fightingStyle: [FightingStyle.ProfessionalWrestling],
    },
    synopses: [
      {
        game: GameTitle.Tekken1,
        summary: 'Lottatore mascherato che combatte per finanziare l\'orfanotrofio in cui è cresciuto.',
        isCanonical: true,
        body: [
          'Cresciuto in un orfanotrofio, King indossa una maschera da giaguaro e diventa un lottatore professionista per sostenerne economicamente le attività.',
          'Il nome e la maschera di King verranno tramandati nel corso della saga, mantenendo viva l\'identità del personaggio anche oltre la singola persona.',
        ],
      },
    ],
  },
  {
    id: 'yoshimitsu',
    name: 'Yoshimitsu',
    imageUrl: '/images/characters/yoshimitsu.jpg',
    debutGame: GameTitle.Tekken1,
    games: [
      GameTitle.Tekken1, GameTitle.Tekken2, GameTitle.Tekken3, GameTitle.TekkenTagTournament,
      GameTitle.Tekken4, GameTitle.Tekken5, GameTitle.Tekken5DR, GameTitle.Tekken6,
      GameTitle.TekkenTagTournament2, GameTitle.Tekken7, GameTitle.Tekken8,
    ],
    infobox: {
      occupation: 'Capo del clan Manji',
      nationality: Nationality.Japanese,
      fightingStyle: [FightingStyle.ManjiSpecialForcesTaijutsu, FightingStyle.Swordsmanship],
    },
    synopses: [
      {
        game: GameTitle.Tekken1,
        summary: 'Alla guida del clan Manji, entra nel torneo per rubare tecnologia alla Zaibatsu e ridistribuirla.',
        isCanonical: true,
        body: [
          'Leader del clan Manji, un gruppo che ruba ai corrotti per aiutare i più deboli, Yoshimitsu partecipa al torneo con l\'obiettivo di infiltrarsi nella Mishima Zaibatsu.',
          'La sua identità, come quella di King, viene tramandata di generazione in generazione all\'interno del clan.',
        ],
      },
    ],
  },
  {
    id: 'xiaoyu-ling',
    name: 'Ling Xiaoyu',
    imageUrl: '/images/characters/xiaoyu-ling.jpg',
    debutGame: GameTitle.Tekken3,
    games: [
      GameTitle.Tekken3, GameTitle.TekkenTagTournament, GameTitle.Tekken4, GameTitle.Tekken5,
      GameTitle.Tekken5DR, GameTitle.Tekken6, GameTitle.TekkenTagTournament2, GameTitle.Tekken7, GameTitle.Tekken8,
    ],
    infobox: {
      fullName: 'Ling Xiaoyu',
      height: '157 cm',
      weight: 'Segreto',
      occupation: 'Studentessa, poi dipendente della Mishima Zaibatsu',
      nationality: Nationality.Chinese,
      fightingStyle: [FightingStyle.ChineseMartialArts, FightingStyle.Baguazhang],
    },
    relatedCharacterIds: ['jin-kazama'],
    synopses: [
      {
        game: GameTitle.Tekken3,
        summary: 'Giovane studentessa che si intrufola nel torneo per convincere Heihachi a farle costruire un parco divertimenti.',
        isCanonical: true,
        body: [
          'Testimone involontaria dell\'incontro tra Jin e Heihachi, Xiaoyu si intrufola nella Mishima Zaibatsu e sfida Heihachi a duello.',
          'In cambio della sua iscrizione a un prestigioso liceo giapponese, ottiene la promessa che, se vincerà il torneo, Heihachi costruirà un parco divertimenti.',
        ],
      },
    ],
  },
  {
    id: 'hwoarang',
    name: 'Hwoarang',
    imageUrl: '/images/characters/hwoarang.jpg',
    debutGame: GameTitle.Tekken3,
    games: [
      GameTitle.Tekken3, GameTitle.TekkenTagTournament, GameTitle.Tekken4, GameTitle.Tekken5,
      GameTitle.Tekken5DR, GameTitle.Tekken6, GameTitle.TekkenTagTournament2, GameTitle.Tekken7, GameTitle.Tekken8,
    ],
    infobox: {
      occupation: 'Ex membro delle forze speciali coreane',
      nationality: Nationality.Korean,
      fightingStyle: [FightingStyle.Taekwondo],
    },
    relatedCharacterIds: ['jin-kazama'],
    synopses: [
      {
        game: GameTitle.Tekken3,
        summary: 'Allievo ribelle di Baek Doo San, cerca Jin Kazama per vendicare il proprio maestro.',
        isCanonical: true,
        body: [
          'Convinto che Jin sia responsabile della scomparsa del suo maestro Baek, Hwoarang entra nel torneo con l\'unico scopo di affrontarlo.',
          'La loro rivalità diventa uno dei duelli più iconici e ricorrenti dell\'intera saga.',
        ],
      },
    ],
  },
  {
    id: 'bryan-fury',
    name: 'Bryan Fury',
    imageUrl: '/images/characters/bryan-fury.jpg',
    debutGame: GameTitle.Tekken3,
    games: [
      GameTitle.Tekken3, GameTitle.TekkenTagTournament, GameTitle.Tekken4, GameTitle.Tekken5,
      GameTitle.Tekken5DR, GameTitle.Tekken6, GameTitle.TekkenTagTournament2, GameTitle.Tekken7, GameTitle.Tekken8,
    ],
    infobox: {
      occupation: 'Ex forze speciali, cyborg',
      nationality: Nationality.American,
      fightingStyle: [FightingStyle.Unknown],
    },
    synopses: [
      {
        game: GameTitle.Tekken3,
        summary: 'Riportato in vita come cyborg da un\'organizzazione segreta, semina il caos per puro piacere.',
        isCanonical: true,
        body: [
          'Ucciso in servizio e resuscitato come cyborg da un\'organizzazione oscura, Bryan combatte spinto unicamente dal piacere sadico della violenza.',
          'Diventa uno degli antagonisti ricorrenti più temuti della saga, privo di qualunque motivazione ideologica.',
        ],
      },
    ],
  },
  {
    id: 'asuka-kazama',
    name: 'Asuka Kazama',
    imageUrl: '/images/characters/asuka-kazama.jpg',
    debutGame: GameTitle.Tekken5,
    games: [GameTitle.Tekken5, GameTitle.Tekken5DR, GameTitle.Tekken6, GameTitle.TekkenTagTournament2, GameTitle.Tekken7, GameTitle.Tekken8],
    infobox: {
      weight: 'Segreto',
      occupation: 'Studentessa, aiutante nel dojo di famiglia',
      nationality: Nationality.Japanese,
      fightingStyle: [FightingStyle.KazamaStyleMartialArts],
    },
    relatedCharacterIds: ['jun-kazama'],
    synopses: [
      {
        game: GameTitle.Tekken5,
        summary: 'Lontana parente di Jun Kazama, entra nel torneo per difendere l\'onore del dojo di famiglia.',
        isCanonical: true,
        body: [
          'Dopo che il dojo di famiglia viene distrutto da un rivale, Asuka entra nel torneo per riportare giustizia e ripristinarne l\'onore.',
          'Il suo cognome e il suo stile di combattimento lasciano intendere un legame di sangue, mai del tutto chiarito, con Jun Kazama.',
        ],
      },
    ],
  },
];

export function getCharacterById(id: string): Character | undefined {
  return CHARACTERS.find((c) => c.id === id);
}
