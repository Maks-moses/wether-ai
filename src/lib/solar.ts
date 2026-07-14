const MILLISECONDS_PER_DAY = 86_400_000;
const JULIAN_DAY_1970 = 2_440_588;
const JULIAN_DAY_2000 = 2_451_545;

function toJulianDate(date: Date): number {
  return date.getTime() / MILLISECONDS_PER_DAY - 0.5 + JULIAN_DAY_1970;
}

function fromJulianDate(julianDate: number): Date {
  return new Date((julianDate + 0.5 - JULIAN_DAY_1970) * MILLISECONDS_PER_DAY);
}

/**
 * NOAA/SunCalc approximate solar transit + hour angle formula, accurate to
 * within a few minutes — enough for a "sunrise/sunset" display when the
 * upstream API doesn't provide it.
 */
function calculateSunEvent(date: Date, latitude: number, longitude: number, isSunrise: boolean): Date | null {
  const julianDate = toJulianDate(date);
  const daysSince2000 = julianDate - JULIAN_DAY_2000;

  const meanSolarNoon = daysSince2000 - longitude / 360;
  const solarMeanAnomaly = (357.5291 + 0.98560028 * meanSolarNoon) % 360;
  const meanAnomalyRad = (solarMeanAnomaly * Math.PI) / 180;

  const equationOfCenter =
    1.9148 * Math.sin(meanAnomalyRad) + 0.02 * Math.sin(2 * meanAnomalyRad) + 0.0003 * Math.sin(3 * meanAnomalyRad);

  const eclipticLongitude = (solarMeanAnomaly + equationOfCenter + 180 + 102.9372) % 360;
  const eclipticLongitudeRad = (eclipticLongitude * Math.PI) / 180;

  const solarTransit =
    JULIAN_DAY_2000 +
    meanSolarNoon +
    0.0053 * Math.sin(meanAnomalyRad) -
    0.0069 * Math.sin(2 * eclipticLongitudeRad);

  const declination = Math.asin(Math.sin(eclipticLongitudeRad) * Math.sin((23.44 * Math.PI) / 180));
  const latitudeRad = (latitude * Math.PI) / 180;

  const cosHourAngle =
    (Math.sin((-0.83 * Math.PI) / 180) - Math.sin(latitudeRad) * Math.sin(declination)) /
    (Math.cos(latitudeRad) * Math.cos(declination));

  if (cosHourAngle > 1 || cosHourAngle < -1) {
    return null;
  }

  const hourAngle = (Math.acos(cosHourAngle) * 180) / Math.PI;
  const julianEvent = isSunrise
    ? solarTransit - hourAngle / 360
    : solarTransit + hourAngle / 360;

  return fromJulianDate(julianEvent);
}

export interface SunTimes {
  sunrise: Date | null;
  sunset: Date | null;
}

export function getSunTimes(date: Date, latitude: number, longitude: number): SunTimes {
  return {
    sunrise: calculateSunEvent(date, latitude, longitude, true),
    sunset: calculateSunEvent(date, latitude, longitude, false),
  };
}
