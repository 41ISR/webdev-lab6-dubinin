import { createBrowserRouter } from "react-router-dom"
import Layout from "../pages/Layout/Layout"
import HomePage from "../pages/HomePage/HomePage"
import CityDetails from "../pages/CityDetails/CityDetails"

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                index: true,
                element: <HomePage />
            },
            {
                path: "city/:cityName",
                element: <CityDetails />
            }
        ]
    }
])
