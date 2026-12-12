// Amer Karim Molar Mass of a Gas - the mass of one mole from a measured mass, pressure, volume and temperature (no DOM)
(function (root) {
  'use strict';

  var R = 8.314; // the gas constant, joules per mole per kelvin

  function num(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error(name + ' لازم يكون رقم');
    return n;
  }

  function positive(v, name) {
    var n = num(v, name);
    if (n <= 0) throw new Error(name + ' لازم يكون أكبر من صفر');
    return n;
  }

  // The temperature has to be in kelvin, and the check is that it is above absolute zero.
  function kelvin(temperature) {
    var t = num(temperature, 'درجة الحرارة');
    if (t <= 0) throw new Error('درجة الحرارة بالكلفن لازم تكون أكبر من الصفر المطلق');
    return t;
  }

  // M = m R T / (p V), with the mass in kilograms, the pressure in pascals and the volume in cubic metres.
  function molarMass(mass, temperature, pressure, volume) {
    var m = positive(mass, 'الكتلة');
    var t = kelvin(temperature);
    var p = positive(pressure, 'الضغط');
    var v = positive(volume, 'الحجم');
    return m * R * t / (p * v);
  }

  // The same relation the other way: the mass of this much gas of a known molar mass.
  function massOf(molarMassValue, temperature, pressure, volume) {
    var M = positive(molarMassValue, 'الكتلة المولية');
    return M * positive(pressure, 'الضغط') * positive(volume, 'الحجم') / (R * kelvin(temperature));
  }

  // The density of a gas at a temperature and pressure, which is the same measurement written differently.
  function density(molarMassValue, temperature, pressure) {
    return positive(molarMassValue, 'الكتلة المولية') * positive(pressure, 'الضغط') / (R * kelvin(temperature));
  }

  // Vapour density is the molar mass over two, measured against hydrogen.
  function vapourDensity(molarMassValue) {
    return positive(molarMassValue, 'الكتلة المولية') / 2;
  }

  // The molar mass from a vapour density, which is the reverse of the line above.
  function molarMassFromVapourDensity(vapour) {
    return positive(vapour, 'كثافة البخار') * 2;
  }

  // Everything about one measurement, in grams per mole as well as kilograms.
  function experiment(mass, temperature, pressure, volume) {
    var M = molarMass(mass, temperature, pressure, volume);
    return {
      molarMass: M,
      gramsPerMole: M * 1000,
      vapourDensity: vapourDensity(M),
      density: density(M, temperature, pressure),
      moles: positive(mass, 'الكتلة') / M
    };
  }

  var api = {
    R: R,
    molarMass: molarMass,
    massOf: massOf,
    density: density,
    vapourDensity: vapourDensity,
    molarMassFromVapourDensity: molarMassFromVapourDensity,
    experiment: experiment
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.MolarMassOfAGas = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);