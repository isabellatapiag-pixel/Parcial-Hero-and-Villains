import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, combineLatest, map, of } from 'rxjs';
import { CharactersService } from './characters.service';
import { Character } from '../models/character.model';

const STORAGE_KEY = 'hv:favorites:v1';

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private readonly favIds$ = new BehaviorSubject<Set<string>>(this.load());

  constructor(private chars: CharactersService) {}

  private load(): Set<string> {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return new Set<string>(raw ? JSON.parse(raw) : []);
    } catch {
      return new Set<string>();
    }
  }

  private persist(ids: Set<string>) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(ids)));
  }

  isFavorite(id: string): Observable<boolean> {
    return this.favIds$.pipe(map(set => set.has(id)));
  }

  toggle(id: string) {
    const next = new Set(this.favIds$.value);
    next.has(id) ? next.delete(id) : next.add(id);
    this.favIds$.next(next);
    this.persist(next);
  }

  getFavoriteIds(): Observable<string[]> {
    return this.favIds$.pipe(map(set => Array.from(set)));
  }

  getFavorites(): Observable<Character[]> {
    return combineLatest([this.chars.getAll(), this.favIds$]).pipe(
      map(([list, ids]) => list.filter(c => ids.has(c.id)))
    );
  }
}
