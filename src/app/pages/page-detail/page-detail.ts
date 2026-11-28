import { Component, inject, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cours } from '../../donnees/cours';
import { Catalogue } from '../../services/catalogue';
import { DetailsCours } from '../../composants/details-cours/details-cours';

@Component({
  imports: [DetailsCours, RouterLink],
  selector: 'app-page-detail',
  styleUrl: './page-detail.css',
  templateUrl: './page-detail.html',
})
export class PageDetail {
  private catalogue = inject(Catalogue);
  @Input() id = '';

  get cours(): Cours | undefined {
    return this.catalogue.trouver(Number(this.id));
  }
}
