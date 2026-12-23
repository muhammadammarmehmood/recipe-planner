import { Box, Grid, Typography } from "@mui/material";
import { RecipeCard } from "./RecipeCard";
import { useEffect, useState } from "react";
import type { Meals } from "../../DTO/Response/MealsResponse";
import { getRecipesByArea } from "../../services/recipe-service";
import { useCuisinePreference } from "../UserCuisinePreference/UserCuisinePreference";
import { useFavourites } from "./favouriteReducer";

export function Recipes() {

  const [meals, setMeal] = useState<Meals[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const { preference } = useCuisinePreference();

  const { toggleFavorite, isFavorite } = useFavourites();

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);
    const loadData = async () => {
      try {
        const meals = await getRecipesByArea(preference);
        if (isMounted) {
          setMeal(meals);
          setIsLoading(false);
        }
      } catch (err: any) {
        if (isMounted) {
          setIsLoading(false);
          console.error(err);
        }
      }
    }
    loadData();
    return () => { isMounted = false; };
  }, [preference]);


  return isLoading ? <Box></Box> :
    meals && meals.length > 0 ?
      (
        <Box sx={{ m: 2 }}>
          <Grid container spacing={2.5}>
            {
              meals.map((meal) => (
                <RecipeCard
                  key={meal.mealId}
                  meal={meal}
                  isFavourited={isFavorite(meal.mealId)}
                  onToggleFavourite={()=> toggleFavorite(meal)}
                 ></RecipeCard>
              ))
            }
          </Grid>
        </Box>
      ) :
      <Box>
        <Typography variant="body1">No Data Found</Typography>

      </Box>
}