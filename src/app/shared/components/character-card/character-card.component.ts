import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { Character } from 'src/app/core/models/character.model';

@Component({
  selector: 'app-character-card',
  standalone: true,
  imports: [CommonModule, IonicModule, RouterModule],
  templateUrl: './character-card.component.html',
  styleUrls: ['./character-card.component.scss'],
})
export class CharacterCardComponent {
  @Input({ required: true }) character!: Character;
}
