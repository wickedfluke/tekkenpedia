import { Component } from '@angular/core';
import { FAMILY_TREE } from '../../data/family-tree.data';
import { FamilyTreeNode } from './components/family-tree-node/family-tree-node';

@Component({
  selector: 'app-family-tree',
  imports: [FamilyTreeNode],
  templateUrl: './family-tree.html',
  styleUrl: './family-tree.scss',
})
export class FamilyTree {
  protected readonly roots = FAMILY_TREE;
}
