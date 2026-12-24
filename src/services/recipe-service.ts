import { fetchMealDetail, getRecipesDataByArea } from "../api/recipe-client";
import { toMealDetail, type MealDetail, type RawMealDetail } from "../DTO/Response/MealDetailResponse";
import { transformMeal, type Meals, type RawMealSummary } from "../DTO/Response/MealsResponse"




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
