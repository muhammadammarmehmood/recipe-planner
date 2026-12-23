import { useEffect, useState } from "react";
import { getMealDetail } from "../../services/recipe-service";
import { useNavigate, useParams } from "react-router-dom";
import { Box, Button, Card, CardContent, Chip, Container, Divider, Grid, Stack, Typography } from "@mui/material";
import type { MealDetail } from "../../DTO/Response/MealDetailResponse";
import LanguageIcon from '@mui/icons-material/Language';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

export function RecipeDetail() {

    const navigate = useNavigate();
    const { id } = useParams();

    const [mealDetail, setMealDetail] = useState<MealDetail>();
    const [isLoading, setIsLoading] = useState<boolean>(true);
    useEffect(() => {
        let isMounted = true;
        const loadData = async () => {
            if(!id) return;
            const recipeDetail = await getMealDetail(id);
            try {
                if (isMounted) {
                    setMealDetail(recipeDetail);
                    console.log(recipeDetail)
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
    }, []);


    return isLoading ? <Box></Box> : mealDetail ?
        <>
            <Container maxWidth={false} sx={{ maxWidth: 1440, py: 4, px: { xs: 2, md: 4 } }}>
                {/* Back */}
                <Button
                    startIcon={<ArrowBackIcon />}
                    onClick={() => navigate(-1)}
                    sx={{ mb: 3, color: "text.secondary", "&:hover": { color: "primary.main" } }}
                >
                    Back to Recipes
                </Button>
                <Card sx={{ mt: 5, mb: 3, overflow: "hidden" }}>
                    <Grid container>
                        <Grid size={{ xs: 12, md: 5 }}>
                            <Box
                                component="img"
                                src={mealDetail.thumb}
                                alt={mealDetail.name}
                                sx={{ width: "100%", height: { xs: 150, md: 340 }, objectFit: "cover", display: "block", bgcolor: "grey.100" }}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, md: 7 }}>
                            <CardContent sx={{ p: 4, height: "60%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                                <Typography variant="h3">{mealDetail.name}</Typography>
                                <Box>
                                    {mealDetail.area &&
                                        <Chip label={mealDetail.area} color="secondary" icon={<LanguageIcon />}></Chip>
                                    }
                                </Box>
                                <Stack sx={{ mt: 2, gap: 1 }} direction="row" spacing={1} >

                                    <Button variant="contained" color="primary">
                                        Add to Meal Plan
                                    </Button>
                                    <Button variant="outlined" color="primary">
                                        <FavoriteBorderIcon />
                                        Save to Favorites
                                    </Button>
                                </Stack>
                            </CardContent>
                        </Grid>
                    </Grid>
                </Card>

                <Grid container spacing={3}>
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Card sx={{ height: "100%" }}>
                            <CardContent sx={{ p: 3 }}>
                                <Typography variant="h5" sx={{ mb: 2.5 }}>Ingredients</Typography>
                                <Box component="ul" sx={{ m: 0, p: 0, listStyle: "none" }}>
                                    {mealDetail.ingredients.map((ing, i) => (
                                        <Box key={i} component="li">
                                            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", py: 1.5 }}>
                                                <Typography variant="body2" fontWeight={500}>{ing.name}</Typography>
                                                <Chip
                                                    label={ing.measure}
                                                    size="small"
                                                    variant="outlined"
                                                    sx={{ fontSize: 12, height: 26, borderColor: "divider", color: "text.secondary" }}
                                                />
                                            </Box>
                                            {i < mealDetail.ingredients.length - 1 && <Divider sx={{ borderColor: "grey.100" }} />}
                                        </Box>
                                    ))}
                                </Box>
                            </CardContent>
                        </Card>

                    </Grid>
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Card sx={{ height: "100%" }}>
                            <CardContent sx={{ p: 3 }}>
                                <Typography variant="h5" sx={{ mb: 2.5 }}>Instructions</Typography>
                                <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
                                    {mealDetail.steps.map((step, i) => (
                                        <Box key={i} sx={{ display: "flex", gap: 2 }}>
                                            <Box
                                                sx={{
                                                    width: 28, height: 28, borderRadius: "50%",
                                                    bgcolor: "primary.main", color: "white",
                                                    display: "flex", alignItems: "center", justifyContent: "center",
                                                    fontSize: 12, fontWeight: 700, shrink: 0, flexShrink: 0, mt: 0.25,
                                                }}
                                            >
                                                {i + 1}
                                            </Box>
                                            <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                                                {step}
                                            </Typography>
                                        </Box>
                                    ))}
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>
            </Container>
        </> : <><p>Unable to load data</p></>
}