import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { BehaviorSubject, Subject, combineLatest, of } from 'rxjs';
import { debounceTime, switchMap, takeUntil, catchError } from 'rxjs/operators';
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
  private destroy$ = new Subject<void>();

  // Subjects que almacenan los filtros activos
  q$ = new BehaviorSubject<string>('');
  universe$ = new BehaviorSubject<string>('');
  affiliation$ = new BehaviorSubject<string>('');

  // Estado actual del segmento seleccionado
  uniSelected = '';
  affSelected = '';

  // Resultados
  results: Character[] = [];
  loading = false;

  // Opciones de filtros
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
          return this.svc
            .search({ q, universe: u || undefined, affiliation: a || undefined })
            .pipe(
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

  /** Manejadores para los segmentos **/
  onUniverseChange(ev: any) {
    this.uniSelected = String(ev.detail?.value ?? '');
    this.universe$.next(this.uniSelected);
  }

  onAffiliationChange(ev: any) {
    this.affSelected = String(ev.detail?.value ?? '');
    this.affiliation$.next(this.affSelected);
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
