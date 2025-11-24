import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Character } from '../models/character.model';
import { Observable, of } from 'rxjs';
import { map, shareReplay, catchError } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class CharactersService {
  private readonly url = 'assets/data/characters.json';
  private readonly cache$ = this.http.get<Character[]>(this.url).pipe(
    catchError(err => {
      console.error('Error cargando characters.json', err);
      return of([] as Character[]);
    }),
    map(list => list.sort((a, b) => a.name.localeCompare(b.name))),
    shareReplay(1)
  );

  constructor(private http: HttpClient) {}

  getAll(): Observable<Character[]> {
    return this.cache$;
  }

  getById(id: string): Observable<Character | undefined> {
    return this.getAll().pipe(map(list => list.find(c => c.id === id)));
  }

  search(params: { q?: string; universe?: string; affiliation?: string; minRating?: number }): Observable<Character[]> {
    const q = (params.q ?? '').trim().toLowerCase();
    const uni = (params.universe ?? '').toLowerCase();
    const aff = (params.affiliation ?? '').toLowerCase();
    const min = params.minRating ?? 0;

    return this.getAll().pipe(
      map(list =>
        list.filter(c => {
          const byQ =
            !q ||
            c.name.toLowerCase().includes(q) ||
            (c.aliases ?? []).some(a => a.toLowerCase().includes(q));
          const byU = !uni || c.universe.toLowerCase() === uni;
          const byA = !aff || c.affiliation.toLowerCase() === aff;
          const byR  = c.rating >= min;
          return byQ && byU && byA && byR;
        })
      )
    );
  }
}
