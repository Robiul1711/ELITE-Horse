import Layout from "@/layout/Layout";
import SignUp from "@/pages/auth/signup/SignUp";
import Home from "@/pages/home/Home";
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
        path: "/search-results",
        element: <SearchResultsPage />,
      },
     
    ],
  },
  {
    path: '/signup',
    element: <SignUp/>
  }
]);

export default router;
