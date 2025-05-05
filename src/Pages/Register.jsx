import React, { use, useState } from "react";
import { Link } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import 'react-toastify/dist/ReactToastify.css';
const Register = () => {
  const { createUser, setUser, updateUser } = use(AuthContext);
  const [nameError, setNameError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const navigate = useNavigate();
  const handleRegister = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const photo = form.photo.value;
    const email = form.email.value;
    const password = form.password.value;
    if (name.length < 5) {
      setNameError("Name Should be more than 5 character");
      return;
    } else {
      setNameError("");
    }
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;
    if (!passwordRegex.test(password)) {
      setPasswordError(
        "Password must have at least 1 uppercase, 1 lowercase letter, and be at least 6 characters long."
      );
      return;
    } else {
      setPasswordError("");
    }

    createUser(email, password)
  .then(() => {
    toast.success("Signup successful!");
    setTimeout(() => {
      navigate("/");
    }, 2000); 
  })
  .catch((error) => {
    toast.error(error.message || "Signup failed. Please try again.");
  });
  };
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

      <form onSubmit={handleRegister} className="w-full max-w-sm mx-auto px-4">
        <fieldset className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              name="name"
              type="text"
              className="input w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Your Name"
              required
            />
            {nameError && <p className="text-red-400 text-xs">{nameError}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              name="email"
              type="email"
              className="input w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Email Address"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Photo URL
            </label>
            <input
              name="photo"
              type="text"
              className="input w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="https://example.com/photo.jpg"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              name="password"
              type="password"
              className="input w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Password"
              required
            />
            {passwordError && (
              <p className="text-red-400 text-xs">{passwordError}</p>
            )}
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
