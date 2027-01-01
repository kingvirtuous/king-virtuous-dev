/**
 * Exact integer minor-unit money utilities.
 *
 * Financial calculations in King Virtuous must NEVER rely on JavaScript
 * floating-point arithmetic. All amounts are stored and calculated in integer
 * minor units (e.g., cents for USD, kobo for NGN) using BigInt or safe integers.
 */

const DECIMAL_PATTERN = /^(-)?(\d+)(?:\.(\d+))?$/;

/**
 * Parses a decimal string (e.g. "125.50") into integer minor units using exact
 * string manipulation rather than floating-point multiplication.
 */
export function parseDecimalToMinorUnits(value: string, decimals = 2): number {
  const trimmed = value.trim();
  const match = DECIMAL_PATTERN.exec(trimmed);
  if (!match) {
    throw new Error(`Invalid monetary amount: "${value}"`);
  }

  const sign = match[1] ? -1 : 1;
  const wholePart = match[2] ?? "0";
  const rawFraction = match[3] ?? "";

  if (rawFraction.length > decimals) {
    throw new Error(
      `Amount "${value}" has ${rawFraction.length} decimal places, maximum allowed is ${decimals}.`,
    );
  }

  const paddedFraction = rawFraction.padEnd(decimals, "0");
  const combined = BigInt(wholePart + paddedFraction) * BigInt(sign);

  if (
    combined > BigInt(Number.MAX_SAFE_INTEGER) ||
    combined < BigInt(Number.MIN_SAFE_INTEGER)
  ) {
    throw new Error(`Amount "${value}" exceeds safe integer bounds.`);
  }

  return Number(combined);
}

/**
 * Formats integer minor units into an exact decimal string without floating-point math.
 */
export function formatMinorUnitsToDecimal(minorUnits: number, decimals = 2): string {
  if (!Number.isSafeInteger(minorUnits)) {
    throw new Error(`Minor units must be a safe integer, received: ${minorUnits}`);
  }

  const isNegative = minorUnits < 0;
  const absStr = Math.abs(minorUnits).toString();

  if (decimals === 0) {
    return `${isNegative ? "-" : ""}${absStr}`;
  }

  const padded = absStr.padStart(decimals + 1, "0");
  const whole = padded.slice(0, -decimals);
  const fraction = padded.slice(-decimals);

  return `${isNegative ? "-" : ""}${whole}.${fraction}`;
}
