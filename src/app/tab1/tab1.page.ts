import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { BehaviorSubject, Subject, combineLatest, of } from 'rxjs';
import { debounceTime, switchMap, takeUntil, catchError, map } from 'rxjs/operators';
import { CharactersService } from '../core/services/characters.service';
import { Character } from '../core/models/character.model';
import { CharacterCardComponent } from '../shared/components/character-card/character-card.component';
import { ThemeService } from 'src/app/core/services/theme.service';

@Component({
  selector: 'app-tab1',
  standalone: true,
  templateUrl: './tab1.page.html',
  styleUrls: ['./tab1.page.scss'],
  imports: [CommonModule, IonicModule, FormsModule, RouterModule, CharacterCardComponent],
})
export class Tab1Page implements OnDestroy {
  private destroy$ = new Subject<void>();

  // Subjects que almacenan los filtros activos
  q$ = new BehaviorSubject<string>('');
  universe$ = new BehaviorSubject<string>('');
  affiliation$ = new BehaviorSubject<string>('');
  minRating$ = new BehaviorSubject<number>(0);
  sort$ = new BehaviorSubject<'az' | 'za'>('az');

  // Estado actual del segmento seleccionado
  uniSelected = '';
  affSelected = '';
  sortSelected: 'az' | 'za' = 'az';
  minRating = 0;

  // Resultados
  results: Character[] = [];
  loading = false;

  // Opciones de filtros
  universes = ['Marvel', 'DC', 'Original'];
  affiliations = ['Hero', 'Villain', 'Neutral'];



  constructor(private svc: CharactersService, public theme: ThemeService) {
    combineLatest([
      this.q$.pipe(debounceTime(300)),
      this.universe$,
      this.affiliation$,
      this.minRating$,
      this.sort$,
    ])
      .pipe(
        takeUntil(this.destroy$),
        switchMap(([q, u, a, min, sort]) => {
          this.loading = true;
          return this.svc
            .search({ q, universe: u || undefined, affiliation: a || undefined, minRating: min })
            .pipe(
              map(list => this.sortByName(list, sort)),
              catchError(() => {
                this.loading = false;
                return of([]);
              })
            );
        })
      )
      .subscribe((list) => {
        this.results = list;
        this.loading = false;
      });
  }

  private sortByName(list: Character[], order: 'az' | 'za') {
    return [...list].sort((a, b) =>
      order === 'az' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
    );
  }

  /** Manejadores para los segmentos **/
  onUniverseChange(ev: any) {
    this.uniSelected = String(ev.detail?.value ?? '');
    this.universe$.next(this.uniSelected);
  }

  onAffiliationChange(ev: any) {
    this.affSelected = String(ev.detail?.value ?? '');
    this.affiliation$.next(this.affSelected);
  }

  onSortChange(ev: any) {
    this.sortSelected = (ev.detail?.value as 'az' | 'za') ?? 'az';
    this.sort$.next(this.sortSelected);
  }

  onMinRatingChange(ev: any) {
    this.minRating = Number(ev.detail?.value ?? 0);
    this.minRating$.next(this.minRating);
  }

  /** trackBy para *ngFor **/
  trackById(_: number, c: Character) {
    return c.id;
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
