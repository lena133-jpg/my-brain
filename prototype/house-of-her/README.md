# House of Her: design prototype

The approved direction for My Brain: Today first, six rooms (Salon, Atelier, Treasury, Back Office, Boudoir, Library), English UI, Archivo type.

Artifact: https://claude.ai/artifact/M68ftsnZLXUaAax9EZjGWL

**Status: prototype on sample data.** Nothing is saved, no AI engine and no database are connected. It is not the production app and is never published to the production artifact.

## Parts (`src/`, concatenated in this order by `build.sh`)

- `a.css.html`: tokens and Today styles
- `c.kit.html`: shared room frame (`.rhero`, `.k-*`)
- `b.body.html`: shell, sample state `S`, Today, command pill, `window.MB` API
- `r-<room>.html`: one file per room; styles scoped to `.rm-<room>`, registers `MB.ROOM.<room> = {mount, refresh, ask}`

## Next

Replace the sample state with the data layer (`app/src/js`, schema v1), room by room, starting with Today and the Salon.
