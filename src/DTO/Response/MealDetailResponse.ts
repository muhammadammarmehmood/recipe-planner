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


function parseIngredients(raw: RawMealDetail): Ingredient[] {
  const list: Ingredient[] = [];
  for (let i = 1; i <= 20; i++) {
    const name = raw[`strIngredient${i}`]?.trim();
    if (!name) continue;
    list.push({ name, measure: raw[`strMeasure${i}`]?.trim() ?? '' });
  }
  return list;
}

function parseSteps(text: string | null): string[] {
  return (text ?? '')
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter((s) => s && !/^step\s*\d+$/i.test(s))
    .map((s) => s.replace(/^\d+[.)]\s*/, ''));
}

export function toMealDetail(raw: RawMealDetail): MealDetail {
  return {
    id: raw.idMeal ?? '',
    name: raw.strMeal ?? '',
    category: raw.strCategory ?? '',
    area: raw.strArea ?? '',
    thumb: raw.strMealThumb ?? '',
    youtube: raw.strYoutube ?? '',
    steps: parseSteps(raw.strInstructions),
    ingredients: parseIngredients(raw),
  };
}