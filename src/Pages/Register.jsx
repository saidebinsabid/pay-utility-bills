// src/pages/Register.jsx

import React from "react";
import { Link } from "react-router";

const Register = () => {
  return (
    <div className="w-11/12 mx-auto flex flex-col items-center space-y-6 my-16">
      <div className="text-center space-y-3">
        <h2 className="text-3xl font-bold">
          Welcome to Zap<span className="text-green-500">My</span>Bill !
        </h2>
        <p className=" text-gray-600">
          Join us and make your life easier. <br />
          With our platform, you can pay all your bills in one place — fast,
          secure, and convenient.
        </p>
      </div>

      <form className="w-full max-w-sm mx-auto px-4">
        <fieldset className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              className="input w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Your Name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              className="input w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Email Address"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Photo URL
            </label>
            <input
              type="text"
              className="input w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="https://example.com/photo.jpg"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              className="input w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Password"
            />
          </div>
          <button
            type="submit"
            className="btn w-full py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg"
          >
            Register
          </button>
          <p className="font-semibold text-center">
            Already Have An account ?{" "}
            <Link className="text-secondary" to="/auth/login">
              Login
            </Link>{" "}
          </p>
        </fieldset>
      </form>
    </div>
  );
};

export default Register;
