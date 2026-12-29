# Client

Z katalogu `client` uruchom `npm install`, a potem `npm run dev`.

## Katalog YouTube

Ustaw `YOUTUBE_API_KEY` w środowisku lub w lokalnym pliku `client/.env.local`. Klucz musi mieć dostęp do YouTube Data API v3. `npm run dev` i `npm run build` wtedy odświeżają katalog publicznych materiałów z kanału. Samą synchronizację uruchamia `npm run sync:youtube`.

Tytuły i linki trafiają do [youtube-videos.json](src/features/home/youtube-videos.json). Własne pola, np. `genres`, są zachowywane dla filmów nadal obecnych w katalogu. Przy braku klucza lub błędzie API strona korzysta z ostatniego zapisanego pliku.

## Water Sort Puzzle

Wejdź na `/games/water-sort-puzzle`. Przy wejściu gra losuje od 6 do 12 fiolek, w tym dwie puste.

- [WaterSortPage.tsx](src/features/water-sort/WaterSortPage.tsx) zawiera układ planszy i reguły ruchu. Kolory zapisujemy od dna do wylotu.
- [createRandomBoard.ts](src/features/water-sort/createRandomBoard.ts) miesza ułożoną planszę odwracalnymi ruchami, żeby każda pełna fiolka zawierała kilka kolorów, a plansza miała rozwiązanie.
- [Vial.tsx](src/features/water-sort/components/Vial.tsx) rysuje fiolkę i warstwy cieczy. Pojemność fiolki jest w [types.ts](src/features/water-sort/types.ts).
