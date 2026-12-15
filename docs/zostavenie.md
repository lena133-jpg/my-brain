# Zostavenie a publikovanie appky

Zdroj appky je v `app/src/`. Publikuje sa jeden súbor `dist/my-brain.html`, ktorý z neho zostaví `tools/build.py`.

## Štruktúra zdroja

| Súbor | Obsah |
| --- | --- |
| `head.html` | Názov stránky, meta údaje, písma |
| `css/00` až `css/10` | Štýly po oblastiach: základ, ovládacie prvky, navigácia, domov, zoznamy úloh, týždeň, businessy, projekty, inbox, prekrytia, plánovač a život |
| `body.html` | Kostra stránky: navigácia, obrazovky, prekrytia |
| `js/00` až `js/25` | Skript po oblastiach: jadro, pomocné funkcie, zápisy dát, obrazovky, mozog, plánovač, akcie, štart |
| `manifest.json` | Poradie súborov a spojovacie riadky medzi nimi |

Celý skript je jedna uzavretá funkcia rozdelená na súbory. Súbory `js/` preto nie sú samostatné moduly: dávajú zmysel len spojené v poradí z `manifest.json`.

## Zostavenie

```
python3 tools/build.py
```

## Kontrola pred publikovaním

```
tools/check.sh
```

Zostaví stránku, pridá obal, ktorý dopĺňa publikačný nástroj, a porovná výsledok bajt po bajte s najnovšou kópiou v `app/published/`. Kým sa zdroj nezmenil, výsledok musí byť „identical“.

Po zámernej zmene zdroja sa výsledok líši; vtedy sa kontroluje ukážková kópia a po publikovaní sa nová verzia uloží do `app/published/`.

## Publikovanie

1. Prečítať živú appku a porovnať s najnovšou kópiou v `app/published/`. Ak sa líšia, niekto publikoval odinakiaľ: zastaviť a uložiť živú verziu ako novú kópiu.
2. Zostaviť a publikovať do ukážkovej kópie, skontrolovať.
3. So súhlasom majiteľky publikovať `dist/my-brain.html` do živej appky.
4. Prečítať živú appku späť a uložiť ju do `app/published/` pod označením novej verzie.

## Overenie rozdelenia

| Dátum | Výsledok |
| --- | --- |
| 2026-12-15 | Zdroj rozdelený na 39 súborov (hlavička, 11 štýlov, kostra, 26 častí skriptu). Zostavenie je bajt po bajte zhodné s publikovanou verziou `1796720021-c19f` (245 937 bajtov); skript prešiel kontrolou syntaxe. |
