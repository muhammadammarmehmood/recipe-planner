import { fetchMealDetail, getRecipesDataByArea } from "../../api/recipes.api";
import type { Ingredient, MealDetail, RawMealDetail } from "../../DTO/Response/MealDetailResponse";
import type { Meals, RawMealSummary } from "../../DTO/Response/MealsResponse"


const transformMeal = (meal: RawMealSummary): Meals => ({
  mealId: meal.idMeal,
  mealName: meal.strMeal,
  mealThumbnailUrl: meal.strMealThumb,
  country: meal.strCountry
});

export const getRecipesByArea = async (area: string): Promise<Meals[]> => {
  const rawData = await getRecipesDataByArea(area);
  return (rawData.meals || []).map((data: RawMealSummary) => transformMeal(data));
}

export const getMealDetail = async (mealId: string): Promise<MealDetail | undefined> => {
  const rawData: RawMealDetail = await fetchMealDetail(mealId);
  const raw = rawData.meals?.[0];
  if (!raw) return undefined;
  return toMealDetail(raw);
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

function toMealDetail(raw: RawMealDetail): MealDetail {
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