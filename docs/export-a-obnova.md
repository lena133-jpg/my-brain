# Export a obnova dát

Databáza appky nemá programové rozhranie mimo Clauda. Export aj obnovu preto robí sedenie Clauda nástrojom na dáta artefaktu (`ArtifactData`).

## Export

1. Pre každú zbierku zo `schema/core-schema.v1.json` spusti čítanie celej zbierky s ukladaním do súborov (`action: list`, `query.limit: 1000`, `out_dir`). Pri viac ako 1000 záznamoch pokračuj cez `next_cursor`.
2. Vznikne jeden súbor JSON na záznam: `<out_dir>/<zbierka>/<id>.json`. Súbor obsahuje polia záznamu, nie jeho verziu.
3. Zapíš `MANIFEST.json`: dátum, verzia schémy, počet záznamov na zbierku.
4. Ulož export na miesto určené majiteľkou. Do tohto repozitára export nepatrí.

## Obnova

1. Obnovuj vždy najprv do skúšobnej zbierky alebo do ukážkovej kópie, nikdy rovno cez živé dáta.
2. Zápis po dávkach najviac 50 záznamov (`action: batch`, `op: set`, `file_path` na súbor záznamu).
3. Po zápise prečítaj zbierku späť a porovnaj so súbormi exportu.
4. Obnova do živej appky prepisuje záznamy s rovnakým označením. Vyžaduje výslovný súhlas majiteľky a čerstvý export tesne pred ňou.

## Overenie

| Dátum | Kde | Výsledok |
| --- | --- | --- |
| 2026-12-15 | Ukážková kópia | Export 105 záznamov zo 4 zbierok (`items`, `tasks`, `inbox`, `meta`). 5 záznamov obnovených do skúšobnej zbierky, prečítaných späť a zhodných s exportom; skúšobná zbierka zmazaná. |

Neoverené: export živej appky ako pravidelný beh, obnova celej zbierky, zbierky s viac ako 1000 záznamami.

## Kam idú exporty

Rozhodnutie majiteľky z 15. 12. 2026: exporty sa ukladajú do jej iCloud Drive, do priečinka `Zaloha My Brain/<dátum>/`, vedľa zálohy projektov. Export preto beží cez Mac, nie z cloudu. Do tohto repozitára sa exporty neukladajú.
