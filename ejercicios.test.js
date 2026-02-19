const {
  sumar,
  esPar,
  convertirAMayusculas,
  calcularPromedio
} = require("./ejercicios");

test("sumar dos números", () => {
  expect(sumar(2, 3)).toBe(5);
});

test("verifica número par", () => {
  expect(esPar(4)).toBe(true);
  expect(esPar(5)).toBe(false);
});

test("convertir texto a mayúsculas", () => {
  expect(convertirAMayusculas("hola")).toBe("HOLA");
});

test("calcular promedio", () => {
  expect(calcularPromedio([10, 20, 30])).toBe(20);
});

