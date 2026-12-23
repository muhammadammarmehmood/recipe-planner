import { useEffect, useReducer } from "react";
import type { Meals } from "../../DTO/Response/MealsResponse";

type FavoritesAction =
    | { type: 'TOGGLE_FAVORITE'; payload: Meals }
    | { type: 'CLEAR_ALL' };

const STORAGE_KEY = 'favoriteRecipes';

function loadFavourites(): Meals[] {
    try {
        const favourites = localStorage.getItem(STORAGE_KEY);
        return favourites ? JSON.parse(favourites) : [];
    } catch (error) {
        console.error("Error loading favourites from localStorage:", error);
        return [];
    }
}

function favouriteReducer(state: Meals[], action: FavoritesAction) {
    switch (action.type) {
        case 'TOGGLE_FAVORITE': {
            const isFavorite = state.some(meal => meal.mealId === action.payload.mealId);
            if (isFavorite) {
                const updatedState = state.filter(meal => meal.mealId !== action.payload.mealId);
                localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedState));
                return updatedState;
            }
            return [...state, action.payload];
        }
        case 'CLEAR_ALL':
            return [];
        default:
            return state;
    }
}

export function useFavourites() {
    const [favourites, dispatch] = useReducer(favouriteReducer, [], loadFavourites);
    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(favourites));
        } catch (error) {
            console.error("Error saving favourites to localStorage:", error);
        }
    }, [favourites]);

    const toggleFavorite = (recipe: Meals) => {
        dispatch({ type: 'TOGGLE_FAVORITE', payload: recipe });
    };

    const clearAll = () => {
        dispatch({ type: 'CLEAR_ALL' });
    };

    const isFavorite = (id: string) => {
        return favourites.some((item) => item.mealId === id);
    };
     return { favourites, toggleFavorite, clearAll, isFavorite };
}