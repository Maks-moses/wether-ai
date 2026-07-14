/**
 * Approximates "feels like" temperature from temperature + wind speed alone
 * (the upstream API does not return humidity). Wind chill is only valid for
 * cold, breezy conditions; outside that range the actual temperature is the
 * best available estimate.
 */
export function estimateFeelsLike(temperatureCelsius: number, windSpeedKmh: number): number {
  const isWindChillRange = temperatureCelsius <= 10 && windSpeedKmh > 4.8;
  if (!isWindChillRange) return temperatureCelsius;

  const windPow = Math.pow(windSpeedKmh, 0.16);
  const windChill =
    13.12 +
    0.6215 * temperatureCelsius -
    11.37 * windPow +
    0.3965 * temperatureCelsius * windPow;

  return Math.round(windChill * 10) / 10;
}

export function celsiusToFahrenheit(celsius: number): number {
  return (celsius * 9) / 5 + 32;
}
