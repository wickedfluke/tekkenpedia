export enum GameTitle {
  Tekken1 = 'TEKKEN',
  Tekken2 = 'TEKKEN_2',
  Tekken3 = 'TEKKEN_3',
  TekkenTagTournament = 'TTT',
  Tekken4 = 'TEKKEN_4',
  Tekken5 = 'TEKKEN_5',
  Tekken5DR = 'TEKKEN_5_DR',
  Tekken6 = 'TEKKEN_6',
  TekkenTagTournament2 = 'TTT2',
  Tekken7 = 'TEKKEN_7',
  Tekken8 = 'TEKKEN_8',
}

export enum FightingStyle {
  Karate = 'Karate',
  MishimaStyleFighting = 'Mishima Style Fighting Karate',
  KazamaStyleMartialArts = 'Kazama-Style Traditional Martial Arts',
  Judo = 'Judo',
  ChineseMartialArts = 'Chinese Martial Arts',
  Ninjutsu = 'Ninjutsu',
  ProfessionalWrestling = 'Professional Wrestling',
  Boxing = 'Boxing',
  MuayThai = 'Muay Thai',
  Capoeira = 'Capoeira',
  Aikido = 'Aikido',
  Baguazhang = 'Baguazhang',
  Taekwondo = 'Taekwondo',
  Ssangsudo = 'Ssangsudo',
  KenpoKarate = 'Kenpo Karate',
  ManjiStyleJujitsu = 'Manji-Style Jujitsu',
  KoppoAikido = 'Koppo Techniques + Aikido',
  MartialArts = 'Martial Arts',
  PowerFighter = 'Power Fighter (Sheer Force)',
  Unknown = 'Unknown',
}

export enum Nationality {
  Japanese = 'Japanese',
  American = 'American',
  Chinese = 'Chinese',
  Korean = 'Korean',
  Mexican = 'Mexican',
  British = 'British',
  Irish = 'Irish',
  Swedish = 'Swedish',
  Russian = 'Russian',
  Unknown = 'Unknown',
}

export type RelationType =
  | 'father'
  | 'mother'
  | 'son'
  | 'daughter'
  | 'grandfather'
  | 'grandson'
  | 'sibling'
  | 'half-sibling'
  | 'spouse'
  | 'adoptive-father'
  | 'adoptive-son'
  | 'other';
