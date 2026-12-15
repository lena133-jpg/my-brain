# My Brain

Domov pre kód a technickú konfiguráciu osobného operačného systému My Brain.

## Čo tu je

| Priečinok | Obsah |
| --- | --- |
| `app/published/` | Presné kópie publikovanej appky, jedna na verziu. Slúžia ako východisko a na návrat späť. |
| `schema/` | Schéma jadra: zbierky, polia, väzby a pravidlá. |
| `docs/` | Postupy: export a obnova dát, publikovanie appky. |

Neskôr pribudne `app/src/` (zdroj appky rozdelený na súbory), `capabilities/` (schopnosti motora) a `tests/`.

## Čo sem nepatrí

- Prevádzkové dáta: úlohy, rozhodnutia, znalosti, čísla businessov. Žijú v databáze appky.
- Obchodné dokumenty, videá a obrázky. Patria do úložiska súborov.
- Heslá, tokeny, API kľúče a súbory `.env`. Nikdy.

## Stav

Fáza 1 (jadro), rozpracovaná. Appka sa zatiaľ publikuje v podobe z `app/published/`; z tohto repozitára sa do nej ešte nič nenasadilo.

Plán a rozhodnutia sú v dokumente My Brain: Product Blueprint.
