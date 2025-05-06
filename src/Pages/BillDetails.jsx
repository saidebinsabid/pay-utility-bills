import React, { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import NavBar from "../Components/NavBar";
import BillsDetailsCard from "../Components/BillsDetailsCard";
import Footer from "../Components/Footer";
import { ToastContainer } from "react-toastify";

const BillDetails = () => {
  const data = useLoaderData();
  const { id } = useParams();
  const [bills, setBills] = useState({});
  useEffect(() => {
    const billsDetails = data.find((singleBill) => singleBill.id == id);
    setBills(billsDetails);
  }, [data, id]);
  return (
    <>
      <ToastContainer></ToastContainer>
      <div className="w-11/12 mx-auto my-16">
        <h1 className="text-center mb-8 text-3xl font-semibold">
          Quickly pay- your{" "}
          <span className="text-green-500">{bills.organization}</span>{" "}
          <span className="capitalize">
            {bills.bill_type} Bill <br /> using your available credit balance
          </span>
        </h1>
        <BillsDetailsCard bills={bills}></BillsDetailsCard>
      </div>
    </>
  );
};

export default BillDetails;
