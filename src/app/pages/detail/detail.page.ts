import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { Observable, switchMap } from 'rxjs';
import { Character } from 'src/app/core/models/character.model';
import { CharactersService } from 'src/app/core/services/characters.service';


@Component({
  selector: 'app-detail',
  standalone: true,
  imports: [CommonModule, IonicModule, RouterModule],
  templateUrl: './detail.page.html',
  styleUrls: ['./detail.page.scss'],
})
export class DetailPage {
  character$!: Observable<Character | undefined>;

  constructor(route: ActivatedRoute, svc: CharactersService) {
    this.character$ = route.paramMap.pipe(
      switchMap(params => svc.getById(params.get('id')!))
    );
  }
}
