import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { Tab1Page } from './tab1.page';

// importa directamente el componente standalone
import { CharacterCardComponent } from '../shared/components/character-card/character-card.component';

@NgModule({
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    RouterModule.forChild([{ path: '', component: Tab1Page }]),
    CharacterCardComponent, // <-- AQUI
  ],
  declarations: [Tab1Page],
})
export class Tab1PageModule {}
