import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { FavoritesService } from '../core/services/favorites.service';
import { Observable } from 'rxjs';
import { Character } from '../core/models/character.model';
import { CharacterCardComponent } from '../shared/components/character-card/character-card.component';

@Component({
  selector: 'app-tab2',
  standalone: true,
  templateUrl: './tab2.page.html',
  styleUrls: ['./tab2.page.scss'],
  imports: [CommonModule, IonicModule, RouterModule, CharacterCardComponent],
})
export class Tab2Page {
  favorites$: Observable<Character[]> = this.favs.getFavorites();
  constructor(private favs: FavoritesService) {}
}
