import React, { use, useState } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router";

const BillsDetailsCard = ({ bills }) => {
  const { user, setUser } = use(AuthContext);
  const navigate = useNavigate();
  const [isPaid, setIsPaid] = useState(false);
  const {
    bill_type,
    organization_img,
    icon,
    organization,
    amount,
    ["due-date"]: dueDate,
  } = bills;

  const formattedDate = new Date(dueDate).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
  const handlePayBill = () => {
    if (user && user.credit >= amount) {
      const updatedUser = {
        ...user,
        credit: user.credit - amount,
      };
      setUser(updatedUser);
      setIsPaid(true);
      toast.success("Bill paid successfully!");
      setTimeout(() => {
        navigate("/bills", { state: { paidBillId: bills.id } });
      }, 2500);
    } else {
      toast.error("Insufficient credit to pay the bill.");
    }
  };
  return (
    <div className="relative flex flex-col bg-base-200 rounded-2xl shadow-md p-6 mb-4 items-center gap-6 max-w-2xl mx-auto">
      <span
        className={`absolute right-8 px-3 rounded-2xl ${
          isPaid ? "bg-green-200" : "bg-red-200"
        }`}
      >
        {isPaid ? "Paid Bill" : "Due Bill"}
      </span>
      <div className="relative bg-base-300">
        <img
          src={organization_img}
          alt={`${organization} logo`}
          className="w-40 h-24 object-contain"
        />
        <img
          src={icon}
          alt={`${bill_type} icon`}
          className="w-12 h-12 absolute -bottom-6 -right-5 object-contain"
        />
      </div>

      <div className="flex text-center flex-col justify-between flex-1 space-y-2">
        <h2 className="text-lg font-semibold">{organization}</h2>
        <p className="italic text-gray-600 capitalize">{bill_type} Bill</p>
        <p>
          Amount: <span className="font-bold">{amount} BDT</span>
        </p>
        <p>Due Date: {formattedDate}</p>
        <button
          onClick={handlePayBill}
          disabled={isPaid}
          className={`mt-2 px-2 py-2 w-44 ${
            isPaid
              ? "bg-gray-300 cursor-not-allowed"
              : "bg-green-600 hover:bg-green-700"
          } text-white rounded-full`}
        >
          {isPaid ? "Paid" : "Pay Bill"}
        </button>

        <Link
          to="/bills"
          className="bg-gray-400 relative mt-2 inline-flex items-center justify-center px-2 py-2 w-44 overflow-hidden font-medium text-indigo-600 transition duration-300 ease-out  rounded-full shadow-md group"
        >
          <span className="absolute inset-0 flex items-center justify-center w-full h-full text-white duration-300 translate-x-full bg-slate-900 group-hover:translate-x-0 ease">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              ></path>
            </svg>
          </span>

          <span className="absolute flex items-center justify-center w-full h-full text-gray-800 transition-all duration-300 transform group-hover:-translate-x-full ease">
            Back to Bills
          </span>
          <span className="relative invisible">Back to Bills</span>
        </Link>
      </div>
    </div>
  );
};

export default BillsDetailsCard;
