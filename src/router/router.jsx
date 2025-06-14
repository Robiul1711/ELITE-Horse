import MyAds from "@/components/dashboard/MyAds";
import SavedAds from "@/components/dashboard/SavedAds";
import SavedSearch from "@/components/dashboard/SavedSearch";
import DadhboardLayout from "@/layout/DadhboardLayout";
import Layout from "@/layout/Layout";
import Ads from "@/pages/ads/Ads";
import Seller from "@/pages/auth/seller/Seller";
import SignIn from "@/pages/auth/signin/SignIn";
import SignUp from "@/pages/auth/signup/SignUp";
import CreateNewAds from "@/pages/createNewAds/CreateNewAds";
import Home from "@/pages/home/Home";
import PlaceAdd from "@/pages/PlaceAdd/PlaceAdd";
import ProffesionalDetalPage from "@/pages/proffesionalDetalPage/ProffesionalDetalPage";
import ProfilePage from "@/pages/profilePage/ProfilePage";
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
      // horse search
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
      {
        path: "/profile",
        element: <ProfilePage />,
      },
      {
        path: "/ads",
        element: <Ads />,
      },
      {
        path: "/create-new-ads",
        element: <CreateNewAds />,
      },
      {
        path: "/review",
        element: <CreateNewAds />,
      },
    ],
  },
  {
    path: "/signup",
    element: <SignUp />,
  },
  {
    path: "/signin",
    element: <SignIn />,
  },
  {
    path: "/seller",
    element: <Seller />,
  },
  {
    path: "/dashboard",
    element: <DadhboardLayout />,
    children: [
      {
        path: "my-ads",
        element: <MyAds />,
      },
      {
        path: "save-search",
        element: <SavedSearch />,
      },
      {
        path: "save-ads",
        element: <SavedAds />,
      },
    ],
  },
]);

export default router;
