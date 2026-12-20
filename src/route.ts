import { createBrowserRouter } from "react-router-dom";
import { Home } from "./components/Home";
import { RecipeDetail } from "./components/Recipes/RecipeDetail";
import { Layout } from "./components/Layout";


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

            }
        ]
    }
]);