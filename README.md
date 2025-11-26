# Heroes & Villains – Ionic + Angular - Isabella Tapia - Juan Benitez

Aplicación móvil para explorar héroes y villanos, ver su ficha detallada y marcarlos como favoritos.  
Hecha con Ionic 8 y Angular 20.

---

## Funcionalidades principales

### Tab 1 – Explorar
- Lista todos los personajes.
- Búsqueda por nombre o alias (con debounce).
- Filtros:
  - Universo: Marvel, DC, Original.
  - Afiliación: Hero, Villain, Neutral.
  - Rating mínimo.
  - Orden A→Z y Z→A.
- Pull to refresh.

### Detalle de personaje
- Muestra imagen, nombre, universo, afiliación.
- Poderes y debilidades.
- Métricas visuales con barras (INT, STR, SPD).
- Botón Wiki.
- Botón de favorito con persistencia.

### Tab 2 – Favoritos
- Lista los personajes marcados como favoritos.
- Usa localStorage para persistencia.

---

## Servicios y métodos

### CharactersService
Responsable de leer y filtrar los personajes desde el JSON local.

- getAll()  
  Carga los personajes desde assets/data/characters.json y los ordena alfabéticamente.

- getById(id)  
  Devuelve un personaje específico por su id.

- search(params)  
  Filtra los personajes por:
  - texto (q)
  - universo
  - afiliación
  - rating mínimo

### FavoritesService
Maneja los favoritos y los guarda en localStorage.

- isFavorite(id)  
  Retorna si un personaje está marcado como favorito.

- toggle(id)  
  Agrega o elimina un favorito.

- getFavoriteIds()  
  Devuelve solo los ids favoritos.

- getFavorites()  
  Devuelve la lista completa de personajes favoritos.

---

## Componentes clave

### CharacterCardComponent
Tarjeta reutilizable que muestra:
- Imagen con ion-img (lazy)
- Nombre y badges
- INT / STR / SPD
- Navegación al detalle

### DetailPage
Pantalla que muestra todos los datos de un personaje y permite agregarlo a favoritos.

---

## Datos de ejemplo
La información se carga desde:
assets/data/characters.json

Incluye:
id, name, aliases, universe, affiliation, powerStats, powers, weaknesses, firstAppearance, rating, image, links.wiki

---

Este README resume la estructura del proyecto, sus funcionalidades y el comportamiento de los servicios principales.
