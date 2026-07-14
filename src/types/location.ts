export interface PlaceSummary {
  id: string;
  name: string;
  displayName: string;
  country: string;
  countryCode: string;
  state: string;
  latitude: number;
  longitude: number;
}

export function toPlaceId(latitude: number, longitude: number): string {
  return `${latitude.toFixed(3)},${longitude.toFixed(3)}`;
}
