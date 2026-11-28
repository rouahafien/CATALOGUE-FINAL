import { Component, Input, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Session } from '../../services/session';
import { Inscriptions } from '../../services/inscriptions';

@Component({
  imports: [FormsModule],
  selector: 'app-connexion',
  styleUrl: './connexion.css',
  templateUrl: './connexion.html',
})
export class Connexion {
  private session = inject(Session);
  private router = inject(Router);
  private inscriptions = inject(Inscriptions);
  erreur = signal('');

  @Input() retour = '';
  nom = '';

  seConnecter() {
    this.session.connecter(this.nom);
    this.inscriptions.charger().subscribe({
      next: () => this.router.navigateByUrl(this.retour || '/mes-inscriptions'),
      error: () => this.erreur.set('Connexion établie, mais vos inscriptions sont inaccessibles (API arrêtée ?).'),
    });
  }
}
