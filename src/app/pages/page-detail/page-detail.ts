import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cours } from '../../models/cours';
import { Catalogue } from '../../services/catalogue';
import { DetailsCours } from '../../composants/details-cours/details-cours';

@Component({
  imports: [DetailsCours, RouterLink],
  selector: 'app-page-detail',
  styleUrl: './page-detail.css',
  templateUrl: './page-detail.html',
})
export class PageDetail implements OnInit {
  private catalogue = inject(Catalogue);
  @Input() id = '';
  cours = signal<Cours | null>(null);
  chargement = signal(true);
  erreur = signal('');

  ngOnInit() {
    this.catalogue.trouver(Number(this.id)).subscribe({
      next: c => {
        this.cours.set(c);
        this.chargement.set(false);
      },
      error: (e: HttpErrorResponse) => {
        this.erreur.set(e.status === 404
          ? "Ce cours n'existe pas."
          : "Impossible de joindre l'API.");
        this.chargement.set(false);
      },
    });
  }
}
