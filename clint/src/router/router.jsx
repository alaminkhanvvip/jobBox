import { createBrowserRouter, } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import Home from "../pages/Home/Home";
import Register from "../pages/Register/Register";

const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        errorElement: <div>404</div>,
        children: [
            {
                path: "/",
                element: <Home />,
            },
            {
                path: "/jobs",
                element: <div>Jobs</div>,
            },
            {
                path: "/companies",
                element: <div>Companies</div>,
            },
            {
              path: "/register",
              element: <Register />,
            },
        ],
    },
]);

export default router;