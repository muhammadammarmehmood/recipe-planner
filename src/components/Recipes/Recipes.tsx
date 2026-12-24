import { Box, Container, Grid, MenuItem, Paper, Select, Typography } from "@mui/material";
import { RecipeCard } from "./RecipeCard";
import { useEffect, useState } from "react";
import type { Meals } from "../../DTO/Response/MealsResponse";
import { getRecipesByArea } from "../../services/recipe-service";
import { useCuisinePreference } from "../UserCuisinePreference/UserCuisinePreference";
import { useFavourites } from "./favouriteReducer";
import { getAreas } from "../../services/area-service";
import type { Areas } from "../../DTO/Response/AreaResponse";

export function Recipes() {

  const { preference } = useCuisinePreference();
  const [area, setArea] = useState<string>(preference);

  const { toggleFavorite, isFavorite } = useFavourites();

  const { meals, isLoading } = useRecipes(area);
  const areas = useAreas();

  return <>
      <Container maxWidth={false} sx={{ maxWidth: 1440, py: 5, px: { xs: 2, md: 4 } }}>
      {/* Hero */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.75 }}>
          Find your next favourite recipe
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Browse recipes from around the world.
        </Typography>
      </Box>
  {
    areas && areas.length > 0 && (
      <Paper sx={{ p: { xs: 2, sm: 3 }, mb: 4, bgcolor: "background.paper" }} elevation={3}>
         <Typography id="country-heading" component="h2" variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
          Browse by country
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Choose a country to load its meals.
        </Typography>

        <Box>          
        <Select value={area} onChange={(e) => setArea(e.target.value as string)} sx={{minWidth:'10em'}}>
          {areas.map((area) => (
            <MenuItem key={`${area.areaName}-${area.country}`} value={area.areaName}>
              {area.country}
            </MenuItem>
          ))}
        </Select>
        </Box>
        </Paper>
        )}
    {isLoading ? <Box></Box> :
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
                    onToggleFavourite={() => toggleFavorite(meal)}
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
    </Container>
  </>
}


function useAreas() {
  const [areas, setAreas] = useState<Areas[]>([]);

  useEffect(() => {
    let isMounted = true;
    const loadAreas = async () => {
      try {
        const areaList = await getAreas();
        if (isMounted) setAreas(areaList);
      } catch (err) {
        console.error("Failed to load areas:", err);
      }
    };
    loadAreas();
    return () => { isMounted = false; };
  }, []);
  console.log("Areas:", areas);
  return areas;
}


function useRecipes(preference: string) {
  const [meals, setMeals] = useState<Meals[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);

    const loadData = async () => {
      try {
        const data = await getRecipesByArea(preference);
        if (isMounted) {
          setMeals(data);
          setIsLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          setIsLoading(false);
          console.error(err);
        }
      }
    };

    loadData();
    return () => { isMounted = false; };
  }, [preference]);

  return { meals, isLoading };
}