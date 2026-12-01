import { describe, expect, it } from "vitest";
import { formatMinorUnitsToDecimal, parseDecimalToMinorUnits } from "./money.js";

describe("money minor-unit helpers", () => {
  it("parses exact decimal strings without floating point errors", () => {
    expect(parseDecimalToMinorUnits("19.99")).toBe(1999);
    expect(parseDecimalToMinorUnits("0.10")).toBe(10);
    expect(parseDecimalToMinorUnits("0.1")).toBe(10);
    expect(parseDecimalToMinorUnits("1000")).toBe(100000);
    expect(parseDecimalToMinorUnits("-42.50")).toBe(-4250);
  });

  it("rejects excessive decimal precision or invalid strings", () => {
    expect(() => parseDecimalToMinorUnits("10.999")).toThrow();
    expect(() => parseDecimalToMinorUnits("abc")).toThrow();
  });

  it("formats minor units back to exact decimal strings", () => {
    expect(formatMinorUnitsToDecimal(1999)).toBe("19.99");
    expect(formatMinorUnitsToDecimal(5)).toBe("0.05");
    expect(formatMinorUnitsToDecimal(-4250)).toBe("-42.50");
    expect(formatMinorUnitsToDecimal(0)).toBe("0.00");
  });
});
