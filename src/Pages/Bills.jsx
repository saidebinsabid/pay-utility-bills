import React from "react";
import { useLoaderData } from "react-router";
import BillCard from "../Components/BillCard";

const Bills = () => {
  const bills = useLoaderData();
  // console.log(bills);
  return (
    <div className="w-11/12 mx-auto my-16">
      <h1 className="text-center text-3xl font-bold mb-5 bg-gradient-to-r from-green-500 to-red-500 bg-clip-text text-transparent">
        Your Current Utility & Service Bills
      </h1>
      {bills.map((bill) => (
        <BillCard key={bill.id} bill={bill}></BillCard>
      ))}
    </div>
  );
};

export default Bills;
