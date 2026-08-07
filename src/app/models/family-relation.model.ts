import { RelationType } from './enums';

export interface FamilyRelation {
  characterId: string;
  relatedCharacterId: string;
  type: RelationType;
}

export interface FamilyTreeNode {
  characterId: string;
  spouseId?: string;
  children?: FamilyTreeNode[];
}
