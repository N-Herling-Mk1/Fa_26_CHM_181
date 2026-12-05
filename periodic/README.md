# Periodic Table // Scan Array

Static mini-site: periodic table with a 3D nucleus/shell scan and per-element readout.

## Layout

```
index.html            page shell
css/style.css         all styling
js/main.js            entry: boot sequence, selection, #Fe deep links
js/boot.js            boot overlay progress bar + step log
js/data.js            loads data/elements.json, derives shells / grid position / phase, validation
js/table.js           grid, category legend, arrow-key navigation
js/readout.js         element tile, A/Z notation + key, stats, details
js/scan.js            three.js scan engine (nucleus assembly, shells, scan band)
data/elements.json    118 elements + category names/colors
assets/icons/         favicon.ico, favicon-32/64/128/512.png, apple-touch-icon.png
```

## Data (`data/elements.json`)

One element per line: `Z, symbol, name, mass, category, A, config`.

- `mass`: IUPAC standard atomic weight (abridged), kept as a string; bracketed = mass number of a reference isotope (no stable isotopes).
- `A`: mass number used for the neutron count (N = A − Z): most abundant isotope for stable elements, reference isotope otherwise.
- `config`: ground-state configuration, noble-gas shorthand. Z ≥ 104 are predicted.

Shell occupancy, period/group and phase are computed in `js/data.js`. On boot the site checks that every element's shells add up to Z and that no two elements share a grid cell; any failure is logged to the console and flagged on the boot screen.

## Run locally

ES modules and `fetch()` do not work from `file://`. Serve the folder instead:

```
python -m http.server 8000
```

Then open http://localhost:8000. On GitHub Pages it works as-is.

## External dependencies

- three.js r128 (cdnjs)
- Google Fonts: Orbitron, Share Tech Mono
