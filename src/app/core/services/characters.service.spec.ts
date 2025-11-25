import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { CharactersService } from './characters.service';
import { Character } from '../models/character.model';
import { of } from 'rxjs';

describe('CharactersService', () => {
  let service: CharactersService;
  let httpMock: HttpTestingController;

  const mockData: Character[] = [
    {
      id: '1',
      name: 'Batman',
      aliases: ['Bruce Wayne'],
      universe: 'DC',
      affiliation: 'Hero',
      powerStats: { intelligence: 95, strength: 30, speed: 30 },
      powers: [],
      weaknesses: [],
      firstAppearance: 1939,
      rating: 4.8,
      image: '',
      links: {}
    },
    {
      id: '2',
      name: 'Joker',
      aliases: ['Clown'],
      universe: 'DC',
      affiliation: 'Villain',
      powerStats: { intelligence: 88, strength: 15, speed: 20 },
      powers: [],
      weaknesses: [],
      firstAppearance: 1940,
      rating: 4.6,
      image: '',
      links: {}
    }
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [CharactersService],
    });

    service = TestBed.inject(CharactersService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  // --------------------------
  // TEST 1: getAll() devuelve personajes ordenados
  // --------------------------
  it('debe obtener todos los personajes ordenados por nombre', () => {
    service.getAll().subscribe(list => {
      expect(list.length).toBe(2);
      expect(list[0].name).toBe('Batman'); // ordenado A-Z
    });

    const req = httpMock.expectOne('assets/data/characters.json');
    expect(req.request.method).toBe('GET');

    req.flush(mockData.reverse()); // probar reordenado
  });

  // --------------------------
  // TEST 2: getById()
  // --------------------------
  it('debe obtener un personaje por id', () => {
    // Simula cache sin llamada HTTP
    spyOn(service as any, 'getAll').and.returnValue(of(mockData));

    service.getById('1').subscribe(c => {
      expect(c).toBeTruthy();
      expect(c?.name).toBe('Batman');
    });
  });

  // --------------------------
  // TEST 3: search por nombre
  // --------------------------
  it('debe filtrar por nombre o alias', () => {
    spyOn(service as any, 'getAll').and.returnValue(of(mockData));

    service.search({ q: 'bat' }).subscribe(list => {
      expect(list.length).toBe(1);
      expect(list[0].name).toContain('Batman');
    });
  });

  // --------------------------
  // TEST 4: search por universo
  // --------------------------
  it('debe filtrar por universo', () => {
    spyOn(service as any, 'getAll').and.returnValue(of(mockData));

    service.search({ universe: 'DC' }).subscribe(list => {
      expect(list.length).toBe(2);
    });

    service.search({ universe: 'Marvel' }).subscribe(list => {
      expect(list.length).toBe(0);
    });
  });

  // --------------------------
  // TEST 5: search por affiliation
  // --------------------------
  it('debe filtrar por afiliación', () => {
    spyOn(service as any, 'getAll').and.returnValue(of(mockData));

    service.search({ affiliation: 'Villain' }).subscribe(list => {
      expect(list.length).toBe(1);
      expect(list[0].name).toBe('Joker');
    });
  });

  // --------------------------
  // TEST 6: search por rating mínimo
  // --------------------------
  it('debe filtrar por rating mínimo', () => {
    spyOn(service as any, 'getAll').and.returnValue(of(mockData));

    service.search({ minRating: 4.7 }).subscribe(list => {
      expect(list.length).toBe(1);
      expect(list[0].name).toBe('Batman');
    });
  });
});
