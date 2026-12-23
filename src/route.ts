import { createBrowserRouter } from "react-router-dom";
import { Home } from "./components/Home";
import { RecipeDetail } from "./components/Recipes/RecipeDetail";
import { Layout } from "./components/Layout";
import { Favourites } from "./pages/Favourite/Favourites";


export const router = createBrowserRouter([
    {
        path: "/",
        Component: Layout,
        children: [
            {
                index: true,
                Component: Home,
            },
            {
                path: "/recipe/:id",
                Component: RecipeDetail

            },
            {
                path: "/favourites",
                Component: Favourites

            }
        ]
    }
]);