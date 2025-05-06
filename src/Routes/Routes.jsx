import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";
import Home from "../Pages/Home";
import AuthLayout from "../Layouts/AuthLayout";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import Bills from "../Pages/Bills";
import PrivateRoute from "../Provider/PrivateRoute";
import MyProfile from "../Pages/MyProfile";
import BillDetails from "../Pages/BillDetails";
import Loading from "../Pages/Loading";

const router = createBrowserRouter([
    {
        path: '/',
        Component: HomeLayout,
        children:[
            {
                path: '/',
                Component: Home,
            },
            {
                path:'/bills',
                element: <PrivateRoute>
                    <Bills></Bills>
                </PrivateRoute>,
                loader: ()=> fetch('/bills.json'),
                hydrateFallbackElement: <Loading></Loading>
            },
            {
                path: '/billsDetails/:id',
                element: <PrivateRoute>
                    <BillDetails></BillDetails>
                </PrivateRoute>,
                loader: ()=> fetch('/bills.json'),
                hydrateFallbackElement: <Loading></Loading> 
            },
            {
                path: '/profile',
                element: <PrivateRoute><MyProfile /></PrivateRoute>, 
            },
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
