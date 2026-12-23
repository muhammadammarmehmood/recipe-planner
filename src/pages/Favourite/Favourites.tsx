import { Box, Button, Grid, Typography } from "@mui/material";
import { useFavourites } from "../../components/Recipes/favouriteReducer";
import { RecipeCard } from "../../components/Recipes/RecipeCard";


export function Favourites() {
    const { favourites, toggleFavorite, clearAll, isFavorite } = useFavourites();


    const clearAllRecipes = () => {
        if (window.confirm("Are you sure you want to clear all favourites?")) {
            clearAll();
        }

    }


    return (
        favourites && favourites.length > 0 ?
            (
                <>
                    <Box sx={{ m: 2 }}>
                        <Typography variant="h5">My Favourites</Typography>
                        <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 1 }}>
                            <Button onClick={()=> clearAllRecipes()}>Clear All</Button>
                        </Box>
                    </Box>
                    <Box sx={{ m: 2 }}>
                        <Grid container spacing={2.5}>
                            {
                                favourites.map((meal) => (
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
                </>
            ) :
            <Box>
                <Typography variant="body1">No Data Found</Typography>

            </Box>

    )
}