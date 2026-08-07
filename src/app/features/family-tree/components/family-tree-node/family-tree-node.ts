import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FamilyTreeNode as FamilyTreeNodeModel } from '../../../../models/family-relation.model';
import { CharacterDataService } from '../../../../core/services/character-data.service';

@Component({
  selector: 'app-family-tree-node',
  imports: [RouterLink, FamilyTreeNode],
  templateUrl: './family-tree-node.html',
  styleUrl: './family-tree-node.scss',
})
export class FamilyTreeNode {
  private readonly characterData = inject(CharacterDataService);

  readonly node = input.required<FamilyTreeNodeModel>();
  readonly isFirst = input(false);
  readonly isLast = input(false);
  readonly isOnly = input(false);

  protected readonly character = computed(() => this.characterData.getById(this.node().characterId));
  protected readonly spouse = computed(() => {
    const spouseId = this.node().spouseId;
    return spouseId ? this.characterData.getById(spouseId) : undefined;
  });
  protected readonly children = computed(() => this.node().children ?? []);
}
