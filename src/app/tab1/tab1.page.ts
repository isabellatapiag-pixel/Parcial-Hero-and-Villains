import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, SegmentValue } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { BehaviorSubject, Subject, combineLatest } from 'rxjs';
import { debounceTime, switchMap, takeUntil } from 'rxjs/operators';
import { CharactersService } from '../core/services/characters.service';
import { Character } from '../core/models/character.model';
import { CharacterCardComponent } from '../shared/components/character-card/character-card.component';

@Component({
  selector: 'app-tab1',
  standalone: true,
  templateUrl: './tab1.page.html',
  styleUrls: ['./tab1.page.scss'],
  imports: [CommonModule, IonicModule, FormsModule, RouterModule, CharacterCardComponent],
})
export class Tab1Page implements OnDestroy {
String(arg0: SegmentValue): string {
throw new Error('Method not implemented.');
}
  private destroy$ = new Subject<void>();

  q$ = new BehaviorSubject<string>('');
  universe$ = new BehaviorSubject<string>('');
  affiliation$ = new BehaviorSubject<string>('');

  results: Character[] = [];
  loading = false;

  universes = ['Marvel', 'DC', 'Original'];
  affiliations = ['Hero', 'Villain', 'Neutral'];

  constructor(private svc: CharactersService) {
    combineLatest([
      this.q$.pipe(debounceTime(300)),
      this.universe$,
      this.affiliation$,
    ])
      .pipe(
        takeUntil(this.destroy$),
        switchMap(([q, u, a]) => {
          this.loading = true;
          return this.svc.search({ q, universe: u || undefined, affiliation: a || undefined });
        })
      )
      .subscribe(list => {
        this.results = list;
        this.loading = false;
      });
  }

  trackById(_: number, c: Character) {
    return c.id;
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
