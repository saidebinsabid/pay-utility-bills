import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";
import Home from "../Pages/Home";
import AuthLayout from "../Layouts/AuthLayout";
import Login from "../Pages/Login";
import Register from "../Pages/Register";

const router = createBrowserRouter([
    {
        path: '/',
        Component: HomeLayout,
        children:[
            {
                path: '/',
                Component: Home,
            }
        ]
    },
    {
        path: '/auth',
        Component: AuthLayout,
        children:[
            {
                path:'/auth/login',
                Component: Login,
            },
            {
                path:'/auth/register',
                Component: Register,
            },
        ]
    }
]);
export default router
