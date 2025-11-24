import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ToastController  } from '@ionic/angular';
import { RouterModule, ActivatedRoute, Router  } from '@angular/router';
import { Observable, of, switchMap } from 'rxjs';
import { Character } from 'src/app/core/models/character.model';
import { CharactersService } from 'src/app/core/services/characters.service';
import { FavoritesService } from 'src/app/core/services/favorites.service';

@Component({
  selector: 'app-detail',
  standalone: true,
  imports: [CommonModule, IonicModule, RouterModule],
  templateUrl: './detail.page.html',
  styleUrls: ['./detail.page.scss'],
})
export class DetailPage {
  character$!: Observable<Character | undefined>;
  isFav$!: Observable<boolean>;

  constructor(
    route: ActivatedRoute,
    svc: CharactersService,
    private favs: FavoritesService,
    private router: Router,
    private toastCtrl: ToastController
  ) {
    this.character$ = route.paramMap.pipe(
      switchMap(params => svc.getById(params.get('id')!))
    );

    // stream para saber si el actual es favorito
    this.isFav$ = this.character$.pipe(
      switchMap(c => c ? this.favs.isFavorite(c.id) : of(false))
    );
  }

  private buildCharacterUrl(id: string): string {
    const base = window.location.origin; // p. ej. http://localhost:8100
    const tree = this.router.createUrlTree(['/character', id]);
    return base + this.router.serializeUrl(tree);
  }

    async share(c: Character) {
    const url = this.buildCharacterUrl(c.id);
    const payload = {
      title: `${c.name} – Héroes & Villanos`,
      text: `Mira el perfil de ${c.name}`,
      url
    };

    try {
      if (navigator.share) {
        await navigator.share(payload);
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        await this.presentToast('Enlace copiado al portapapeles');
      } else {
        // Fallback súper básico
        prompt('Copia este enlace', url);
      }
    } catch {
      // Si el usuario cancela o falla, intentamos copiar
      try {
        await navigator.clipboard.writeText(url);
        await this.presentToast('Enlace copiado al portapapeles');
      } catch {
        await this.presentToast('No se pudo compartir el enlace');
      }
    }
  }

  private async presentToast(message: string) {
    const toast = await this.toastCtrl.create({ message, duration: 1800, position: 'bottom' });
    toast.present();
  }

  toggleFavorite(c: Character) {
    this.favs.toggle(c.id);
  }
}
