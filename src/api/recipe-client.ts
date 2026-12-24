import axios from "axios";
import type { RawMealsApiResponse } from "../DTO/Response/MealsResponse";
import type { RawMealDetail } from "../DTO/Response/MealDetailResponse";
import type { RawAreaResponse, RawAreasApiResponse } from "../DTO/Response/AreaResponse";


const baseApi = 'https://themealdb.com/api/json/v1/1';

export const getRecipesDataByArea = async (area: string): Promise<RawMealsApiResponse> => {
  try {
    const response = await axios.get(`${baseApi}/filter.php`, {
      params: {
        a: area
      }
    });

    return response.data;
  } catch (error) {
    console.error('Error fetching recipes by area:', error);
    throw error;
  }
}

export const fetchMealDetail = async (mealId: string): Promise<RawMealDetail> => {
  try {
    const response = await axios.get(`${baseApi}/lookup.php`, {
      params: {
        i: mealId
      }
    });

    return response.data;
  } catch (error) {
    console.error('Error fetching meal details: ', error);
    throw error;
  }
}

export const fetchAreas = async (): Promise<RawAreaResponse[]> => {
  try {
    const response = await axios.get(`${baseApi}/list.php`, {
      params: {
        a: 'list'
      }
    });
    const areasResponse = response.data;
    if (!areasResponse || !areasResponse.meals) {
      throw new Error('Invalid response from API');
    }
    return areasResponse.meals;
  } catch (error) {
    console.error('Error fetching areas: ', error);
    throw error;
  }

}