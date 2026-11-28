import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FiltreCoursPipe } from '../../pipes/filtre-cours-pipe';
import { TriCoursPipe } from '../../pipes/tri-cours-pipe';
import { UpperCasePipe } from '@angular/common';
import { PlacesRestantesPipe } from '../../pipes/places-restantes-pipe';
import { Cours } from '../../models/cours';
import { Catalogue } from '../../services/catalogue';
@Component({
  imports: [FormsModule, FiltreCoursPipe, TriCoursPipe, UpperCasePipe, PlacesRestantesPipe, RouterLink],
  selector: 'app-liste-cours',
  styleUrl: './liste-cours.css',
  templateUrl: './liste-cours.html',
})
export class ListeCours {
  private catalogue = inject(Catalogue);
  recherche='';
  tri: 'asc' | 'desc'='asc';
  cours = signal<Cours[]>([]);
  chargement = signal(true);
  erreur = signal('');

  ngOnInit() {
    this.catalogue.lister().subscribe({
      next: liste => {
        this.cours.set(liste);
        this.chargement.set(false);
      },
      error: () => {
        this.erreur.set("Impossible de charger les cours. L'API est-elle démarrée ?");
        this.chargement.set(false);
      },
    });
  }
}
