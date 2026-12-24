export interface RawMealsApiResponse {
  meals: RawMealSummary[] | null;
}

export interface RawMealSummary {
  strMeal: string;
  strMealThumb: string;
  idMeal: string;
  strArea: string;
  strCountry: string;
};


export interface Meals {
    mealName : string;
    mealId : string;
    mealThumbnailUrl : string;
    country: string;
}

export const transformMeal = (meal: RawMealSummary): Meals => ({
  mealId: meal.idMeal,
  mealName: meal.strMeal,
  mealThumbnailUrl: meal.strMealThumb,
  country: meal.strCountry
});