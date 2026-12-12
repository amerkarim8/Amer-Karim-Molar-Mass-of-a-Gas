import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import vm from "node:vm";
import { readFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const M = require("../lib.js");

const close = (a, b, tol = 1e-6) => assert.ok(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)), `${a} should be ${b}`);

test("the molar mass from a measurement", () => {
  // half a gram of vapour fills 200 cubic centimetres at 373 K and one atmosphere
  close(M.molarMass(0.5e-3, 373, 101325, 0.0002), 0.0765142, 1e-5);
  close(M.molarMass(0.5e-3, 373, 101325, 0.0002) * 1000, 76.5142, 1e-4);
  assert.equal(M.R, 8.314);
});

test("the mass of a known gas, which is the same relation backwards", () => {
  const mass = M.massOf(0.0765142, 373, 101325, 0.0002);
  close(mass, 0.5e-3, 1e-5);
  close(M.molarMass(mass, 373, 101325, 0.0002), 0.0765142, 1e-5);
});

test("density and vapour density", () => {
  close(M.density(0.0765142, 373, 101325), 2.5002, 1e-4);
  close(M.vapourDensity(76.5142), 38.2571, 1e-6);
  close(M.molarMassFromVapourDensity(38.2571), 76.5142, 1e-6);
});

test("everything about one measurement", () => {
  const e = M.experiment(0.5e-3, 373, 101325, 0.0002);
  close(e.gramsPerMole, 76.5142, 1e-4);
  close(e.moles, 0.5e-3 / 0.0765142, 1e-6);
  close(e.vapourDensity, 0.0382571, 1e-6);
  assert.ok(e.density > 2.4 && e.density < 2.6);
});

test("the same mass filling twice the volume means half the molar mass", () => {
  // M = m R T / (p V), so the volume is on the bottom: a vapour that takes twice the room is half as heavy per mole
  const small = M.molarMass(0.5e-3, 373, 101325, 0.0002);
  const large = M.molarMass(0.5e-3, 373, 101325, 0.0004);
  assert.ok(large < small);
  close(large, small / 2, 1e-9);
});

test("what is refused", () => {
  assert.throws(() => M.molarMass(0, 373, 101325, 0.0002), /الكتلة/);
  assert.throws(() => M.molarMass(0.5e-3, 0, 101325, 0.0002), /الصفر المطلق/);
  assert.throws(() => M.molarMass(0.5e-3, 373, 0, 0.0002), /الضغط/);
  assert.throws(() => M.molarMass(0.5e-3, 373, 101325, 0), /الحجم/);
  assert.throws(() => M.vapourDensity(0), /الكتلة المولية/);
});

test("the file defines the global the page calls, with no module in sight", () => {
  const source = readFileSync(new URL("../lib.js", import.meta.url), "utf8");
  const context = vm.createContext({});
  vm.runInContext(source, context);
  assert.equal(typeof context.MolarMassOfAGas, "object");
  assert.ok(Math.abs(context.MolarMassOfAGas.vapourDensity(76.5142) - 38.2571) < 1e-6);
});