import React from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App.jsx";
import Home from "./pages/Home.jsx";
import "./index.css";
import Menu from "./pages/Menu.jsx";
import OurBranches from "./pages/OurBranches.jsx";
import ContactUs from "./pages/ContactUs.jsx";
import Franchise from "./pages/Franchise.jsx";
import NotFound from "./pages/NotFound.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      {path:'menu',element:<Menu/>},
      {path:'branches',element:<OurBranches/>},
      {path:'contact',element:<ContactUs/>},
      {path:'franchise',element:<Franchise/>},
    ],
  },
  {path:'/*',element:<NotFound/>}
]);
createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />
);
