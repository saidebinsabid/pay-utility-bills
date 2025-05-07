import React, { useState } from "react";
import { useLoaderData, useLocation } from "react-router";
import BillCard from "../Components/BillCard";

const Bills = () => {
  const bills = useLoaderData();
  const location = useLocation();
  const [selectedType, setSelectedType] = useState("All");
  const paidBillId = location.state?.paidBillId;

  // Extract unique bill types
  const billTypes = ["All", ...new Set(bills.map(b => b.bill_type))];

  // Filter bills by selected type
  const filteredBills =
    selectedType === "All"
      ? bills
      : bills.filter(bill => bill.bill_type === selectedType);

  return (
    <div className="w-11/12 mx-auto my-16">
      <h1 className="text-center text-3xl font-bold mb-5 bg-gradient-to-r from-green-500 to-red-500 bg-clip-text text-transparent">
        Your Current Utility & Service Bills
      </h1>

      {/* Dropdown Filter */}
      <div className="mb-6 text-center">
        <select
          className="px-4 py-2 border rounded shadow-sm"
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value)}
        >
          {billTypes.map(type => (
            <option key={type} value={type}>
              {type.charAt(0).toUpperCase() + type.slice(1)} Bill
            </option>
          ))}
        </select>
      </div>

      {filteredBills.length === 0 ? (
        <p className="text-center text-red-500">No bills found for selected type.</p>
      ) : (
        filteredBills.map((bill) => (
          <BillCard key={bill.id} bill={bill} isPaid={bill.id === paidBillId} />
        ))
      )}
    </div>
  );
};

export default Bills;
