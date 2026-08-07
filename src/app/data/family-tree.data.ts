import { FamilyRelation, FamilyTreeNode } from '../models/family-relation.model';

export const FAMILY_TREE: FamilyTreeNode[] = [
  {
    characterId: 'jinpachi-mishima',
    children: [
      {
        characterId: 'heihachi-mishima',
        spouseId: 'kazumi-mishima',
        children: [
          {
            characterId: 'kazuya-mishima',
            spouseId: 'jun-kazama',
            children: [{ characterId: 'jin-kazama' }],
          },
          { characterId: 'lars-alexandersson' },
        ],
      },
    ],
  },
];

export const FAMILY_RELATIONS: FamilyRelation[] = [
  { characterId: 'heihachi-mishima', relatedCharacterId: 'jinpachi-mishima', type: 'father' },
  { characterId: 'jinpachi-mishima', relatedCharacterId: 'heihachi-mishima', type: 'son' },

  { characterId: 'heihachi-mishima', relatedCharacterId: 'kazumi-mishima', type: 'spouse' },
  { characterId: 'kazumi-mishima', relatedCharacterId: 'heihachi-mishima', type: 'spouse' },

  { characterId: 'heihachi-mishima', relatedCharacterId: 'kazuya-mishima', type: 'son' },
  { characterId: 'kazuya-mishima', relatedCharacterId: 'heihachi-mishima', type: 'father' },

  { characterId: 'kazumi-mishima', relatedCharacterId: 'kazuya-mishima', type: 'son' },
  { characterId: 'kazuya-mishima', relatedCharacterId: 'kazumi-mishima', type: 'mother' },

  { characterId: 'heihachi-mishima', relatedCharacterId: 'lars-alexandersson', type: 'son' },
  { characterId: 'lars-alexandersson', relatedCharacterId: 'heihachi-mishima', type: 'father' },
  { characterId: 'lars-alexandersson', relatedCharacterId: 'kazuya-mishima', type: 'half-sibling' },
  { characterId: 'kazuya-mishima', relatedCharacterId: 'lars-alexandersson', type: 'half-sibling' },

  { characterId: 'heihachi-mishima', relatedCharacterId: 'lee-chaolan', type: 'adoptive-son' },
  { characterId: 'lee-chaolan', relatedCharacterId: 'heihachi-mishima', type: 'adoptive-father' },

  { characterId: 'kazuya-mishima', relatedCharacterId: 'jun-kazama', type: 'spouse' },
  { characterId: 'jun-kazama', relatedCharacterId: 'kazuya-mishima', type: 'spouse' },

  { characterId: 'kazuya-mishima', relatedCharacterId: 'jin-kazama', type: 'son' },
  { characterId: 'jin-kazama', relatedCharacterId: 'kazuya-mishima', type: 'father' },

  { characterId: 'jun-kazama', relatedCharacterId: 'jin-kazama', type: 'son' },
  { characterId: 'jin-kazama', relatedCharacterId: 'jun-kazama', type: 'mother' },

  { characterId: 'jin-kazama', relatedCharacterId: 'heihachi-mishima', type: 'grandfather' },
  { characterId: 'heihachi-mishima', relatedCharacterId: 'jin-kazama', type: 'grandson' },

  { characterId: 'jin-kazama', relatedCharacterId: 'devil-jin', type: 'other' },
  { characterId: 'devil-jin', relatedCharacterId: 'jin-kazama', type: 'other' },

  { characterId: 'nina-williams', relatedCharacterId: 'steve-fox', type: 'son' },
  { characterId: 'steve-fox', relatedCharacterId: 'nina-williams', type: 'mother' },
];

export function getFamilyRelationsFor(characterId: string): FamilyRelation[] {
  return FAMILY_RELATIONS.filter((r) => r.characterId === characterId);
}
