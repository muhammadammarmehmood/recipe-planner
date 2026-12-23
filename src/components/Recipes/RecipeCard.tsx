import { Box, Card, CardActionArea, CardContent, CardMedia, Chip, Grid, IconButton, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import type { Meals } from "../../DTO/Response/MealsResponse";

export interface RecipeCardProps {
    meal: Meals;
    isFavourited: boolean;
    onToggleFavourite?: (meal: Meals) => void;
}



export function RecipeCard(props: RecipeCardProps) {
    const meal = props.meal;
    const navigate = useNavigate();
    const onRecipeCardClick = () => {
        console.log("Event");
        navigate(`/recipe/${meal.mealId}`);
    }
    return <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
        <Card variant="outlined" sx={{ position: "relative", height: "100%", display: "flex", flexDirection: "column", "&:hover": { transform: "translateY(-4px)", boxShadow: 4, transition: "all 0.2s ease" }, transition: "all 0.2s ease" }}>
            <IconButton
                onClick={(e) => { e.stopPropagation(); props.onToggleFavourite?.(meal); }}
                size="small"
                aria-label={props.isFavourited ? "Remove from favourites" : "Add to favourites"}
                sx={{
                    position: "absolute", top: 8, right: 8,
                    bgcolor: props.isFavourited ? "error.main" : "rgba(255,255,255,0.92)",
                    color: props.isFavourited ? "white" : "grey.400",
                    width: 36, height: 36,
                    boxShadow: "0 1px 4px rgba(0,0,0,0.2)",
                    "&:hover": { bgcolor: props.isFavourited ? "error.dark" : "white", color: props.isFavourited ? "white" : "error.main" },
                    zIndex: 1,
                }}
            >
                {props.isFavourited ? <FavoriteIcon sx={{ fontSize: 18 }} /> : <FavoriteBorderIcon sx={{ fontSize: 18 }} />}
            </IconButton>
            <CardActionArea onClick={onRecipeCardClick}>
                <Box sx={{ position: "relative", height: 192, bgcolor: "grey.100" }}>
                    <CardMedia
                        component="img"
                        sx={{ height: 192, objectFit: "cover" }}
                        image={meal.mealThumbnailUrl}
                        title={meal.mealName}
                    />
                    <Chip
                        label={meal.country}
                        size="small"
                        sx={{
                            position: "absolute", bottom: 10, left: 10,
                            bgcolor: "#FEF2F2", color: "#B91C1C",
                            fontWeight: 600, fontSize: 11,
                            height: 24, border: "none",
                        }}
                    />
                </Box>
                <CardContent sx={{ pb: 0 }}>
                    <Box sx={{ m: 2 }}>
                        <Typography
                            variant="body1"
                            fontWeight={600}
                            sx={{ mb: 1.5, lineHeight: 1.3, "&:hover": { color: "primary.main" }, transition: "color 0.15s" }}
                            noWrap
                        >
                            {meal.mealName}
                        </Typography>
                    </Box>
                </CardContent>
            </CardActionArea>
        </Card>
    </Grid>



}