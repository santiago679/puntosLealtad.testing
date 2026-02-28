import { describe, test, expect } from "vitest";
import { LoyaltyPoints } from "../src/domain/LoyaltyPoints";

describe("LoyaltyPoints", () => {
  test("debe acumular puntos correctamente", () => {
    const system = new LoyaltyPoints();
    system.acumular(100);
    expect(system.obtenerPuntos()).toBe(100);
  });

  test("no permite acumular valores <= 0", () => {
    const system = new LoyaltyPoints();
    expect(() => system.acumular(0)).toThrow();
  });

  test("debe redimir puntos correctamente", () => {
    const system = new LoyaltyPoints();

    system.acumular(200);
    system.redimir(50);

    expect(system.obtenerPuntos()).toBe(150);
  });

  test("no permite redimir más puntos de los disponibles", () => {
    const system = new LoyaltyPoints();

    system.acumular(100);

    expect(() => system.redimir(200)).toThrow();
  });

  test("máximo 3 acumulaciones por día", () => {
    const system = new LoyaltyPoints();
    system.acumular(10);
    system.acumular(10);
    system.acumular(10);
    expect(() => system.acumular(10)).toThrow();
  });

  test("debe iniciar con 0 puntos", () => {
    const system = new LoyaltyPoints();
    const puntos = system.obtenerPuntos();
    expect(puntos).toBe(0);
  });
  test("no permite redimir valores <= 0", () => {
    const system = new LoyaltyPoints();
    system.acumular(100);
    expect(() => system.redimir(0)).toThrow();
  });
});
