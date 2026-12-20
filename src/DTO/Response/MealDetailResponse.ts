export type RawMealDetail = Record<string, string | null>;

export interface MealDetail {
  id: string;
  name: string;
  category: string;
  area: string;
  thumb: string;
  youtube: string;
  steps: string[];
  ingredients: Ingredient[];
}

export interface Ingredient {
  name: string;
  measure: string;
}