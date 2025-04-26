import Layout from "@/layout/Layout";
import SignUp from "@/pages/auth/signup/SignUp";
import Home from "@/pages/home/Home";
import PlaceAdd from "@/pages/PlaceAdd/PlaceAdd";
import ProffesionalDetalPage from "@/pages/proffesionalDetalPage/ProffesionalDetalPage";
import SearchResultsPage from "@/pages/searchResultsPage/SearchResultsPage";
import { createBrowserRouter } from "react-router-dom";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/elite-property",
        element: <Home />,
      },
      {
        path: "/elite-property-search",
        element: <Home />,
      },
      // horse serrch
      {
        path: "/elite-horse/search-results",
        element: <SearchResultsPage />,
      },
      {
        path: "/place-add",
        element: <PlaceAdd />,
      },
      {
        path: "/proffesional-details",
        element: <ProffesionalDetalPage />,
      },
    ],
  },
  {
    path: "/signup",
    element: <SignUp />,
  },
]);

export default router;
