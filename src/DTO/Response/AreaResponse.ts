export interface RawAreaResponse {
    strArea : string;
    strCountry : string;
}

export interface RawAreasApiResponse {
  meals: RawAreaResponse[] | null;
}

export interface Areas {
    areaName : string;
    country : string;
}

export const transformArea = (area: RawAreaResponse): Areas => ({
  areaName: area.strArea,
  country: area.strCountry
});