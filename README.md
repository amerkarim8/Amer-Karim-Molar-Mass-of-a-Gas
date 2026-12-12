# Amer Karim - Molar Mass of a Gas

The volatile liquid practical as a working page: the mass of one mole of a vapour from its measured mass,
pressure, volume and temperature, the same relation backwards for the mass of a known gas, and the density and
vapour density that follow from it.

Every number on the page comes from `lib.js`, the same file the test suite runs.

- Live page: https://amerkarim8.github.io/Amer-Karim-Molar-Mass-of-a-Gas/
- Source: https://github.com/amerkarim8/Amer-Karim-Molar-Mass-of-a-Gas

## What it does

- **The molar mass**: `M = m R T / (p V)` with R = 8.314, the mass in kilograms, the pressure in pascals and
  the volume in cubic metres, reported in grams per mole as well as kilograms, with the number of moles the
  sample held beside it.
- **The mass of a known gas**: the same relation solved for the mass, which is the form the question takes
  when the gas is named and the volume is asked for.
- **Density**: `p M / (R T)`, the same measurement written as a density, and vapour density, the molar mass
  over two because it is measured against hydrogen, with the reverse lookup as well.
- **The right way round**: the volume sits on the bottom of the fraction, so the same mass filling twice the
  room is half as heavy per mole. The tests pin that down, because I had written it the other way first.
- Refusals: a zero or negative mass, pressure or volume, a temperature that is not above absolute zero, and a
  molar mass or vapour density that is not positive.

## Run the tests

```bash
npm test
```

Seven groups cover the molar mass from a measurement, the mass of a known gas, density and vapour density,
everything about one measurement, the volume being on the bottom, what is refused, and the file defining the
global the page calls.

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`. One test loads the file in a bare context with no module, because Node takes the
`module.exports` path and would otherwise hide a broken browser global.

## Files

- `lib.js` - the molar mass, the mass, the density and the vapour density, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/molar-mass.test.mjs` - the suite.

## License

MIT, Amer Karim.