import React, { use, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";
import { toast } from "react-toastify";

const Login = () => {
  const { signInUser, setLoading} = use(AuthContext)
  const location = useLocation();
  const navigate = useNavigate()
  // console.log(location);
  const [errorMessage, setErrorMessage] = useState("");
  const handleLogin = (e)=>{
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;
    // console.log(email, password);
    signInUser(email, password)
  .then(() => {
    toast.success("Login Successfully");
    const redirectTo = location.state?.from?.pathname || "/";
    navigate(redirectTo, { replace: true });
  })
  .catch(error => {
    toast.error(error.code || "Login failed");
    setErrorMessage(error.message);
    setLoading(false);
  });

  }
  return (
    <div className="w-11/12 mx-auto flex flex-col items-center space-y-3 my-16">
      <div className="text-center space-y-3">
        <h2 className="text-3xl font-bold">Welcome Back!</h2>
        <p className="text-gray-600">
          We are glad to see you again! Pay bills with confidence and ease,{" "}
          <br /> all in one place.
        </p>
      </div>
      <form onSubmit={handleLogin} className="w-full max-w-sm mx-auto px-4">
        <fieldset className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
            name='email'
              type="email"
              className="input w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Email"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
            name='password'
              type="password"
              className="input w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Password"
            />
          </div>
          <div className="text-right">
            <span href="#" className="text-sm text-green-600 hover:underline">
              Forgot password?
            </span>
          </div>
          {errorMessage && <p className="text-red-400 text-xs">{errorMessage}</p>}
          <button
            type="submit"
            className="btn w-full py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg"
          >
            Login
          </button>
          <p className="font-semibold text-center">
            Don't Have An account ?{" "}
            <Link className="text-secondary" to="/auth/register">
              Register
            </Link>{" "}
          </p>
        </fieldset>
      </form>
    </div>
  );
};

export default Login;
