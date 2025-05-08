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
import UpdateProfile from "../Pages/UpdateProfile";
import ErrorPage from "../Pages/ErrorPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout></HomeLayout>,
    children: [
      {
        path: "/",
        element: <Home></Home>,
      },
      {
        path: "/bills",
        element: (
          <PrivateRoute>
            <Bills></Bills>
          </PrivateRoute>
        ),
        loader: () => fetch("/bills.json"),
        hydrateFallbackElement: <Loading></Loading>,
      },
      {
        path: "/billsDetails/:id",
        element: (
          <PrivateRoute>
            <BillDetails></BillDetails>
          </PrivateRoute>
        ),
        loader: () => fetch("/bills.json"),
        hydrateFallbackElement: <Loading></Loading>,
      },
      {
        path: "/profile",
        element: (
          <PrivateRoute>
            <MyProfile />
          </PrivateRoute>
        ),
      },
      {
        path: "/profile/update",
        element:( <PrivateRoute><UpdateProfile></UpdateProfile></PrivateRoute>

        ),
      },
    ],
  },
  {
    path: "/auth",
    element: <AuthLayout></AuthLayout>,
    children: [
      {
        path: "/auth/login",
       element: <Login></Login>,
      },
      {
        path: "/auth/register",
        element: <Register></Register>,
      },
    ],
  },
  {
    path: '/*',
    element: <ErrorPage></ErrorPage>
  }
]);
export default router;
