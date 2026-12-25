import { describe, it, expect } from 'vitest';

export function calculateVaporPressureDeficit(airTempCelsius: number, relativeHumidity: number): number {
  if (relativeHumidity < 0 || relativeHumidity > 100) {
    throw new Error('Relative humidity must be between 0 and 100');
  }
  const saturationVaporPressure = 0.61078 * Math.exp((17.27 * airTempCelsius) / (airTempCelsius + 237.3));
  const actualVaporPressure = saturationVaporPressure * (relativeHumidity / 100);
  const vpd = saturationVaporPressure - actualVaporPressure;
  return Number(vpd.toFixed(3));
}

describe('calculateVaporPressureDeficit', () => {
  it('calculates VPD correctly under normal conditions', () => {
    const vpd = calculateVaporPressureDeficit(24, 60);
    expect(vpd).toBe(1.185);
  });

  it('handles 0% humidity boundary condition', () => {
    const vpd = calculateVaporPressureDeficit(20, 0);
    expect(vpd).toBe(2.339);
  });

  it('handles 100% humidity boundary condition', () => {
    const vpd = calculateVaporPressureDeficit(20, 100);
    expect(vpd).toBe(0);
  });

  it('throws an error for invalid humidity values', () => {
    expect(() => calculateVaporPressureDeficit(20, 105)).toThrowError('Relative humidity must be between 0 and 100');
    expect(() => calculateVaporPressureDeficit(20, -5)).toThrowError('Relative humidity must be between 0 and 100');
  });
});
