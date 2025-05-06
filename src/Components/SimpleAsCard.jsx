import React from "react";

const SimpleAsCard = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition-shadow space-y-4 text-center">
        <h3 className="text-7xl text-gray-700 font-semibold mb-2">1</h3>
        <p className="text-xl font-semibold">Sign Up Account</p>
        <span className="text-gray-500">
        Create your free account in just a few <br /> minute
        </span>
      </div>

      <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition-shadow space-y-4 text-center">
        <h3 className="text-7xl text-gray-700 font-semibold mb-2">2</h3>
        <p className="text-xl font-semibold">See your Utility & Service Bill</p>
        <span className="text-gray-500">
        Easily track all your utility and service bills in one  <br /> place
        </span>
      </div>
      <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition-shadow space-y-4 text-center">
        <h3 className="text-7xl text-gray-700 font-semibold mb-2">3</h3>
        <p className="text-xl font-semibold">
          Pay Your all Utility & Service Bill
        </p>
        <span className="text-gray-500">
        Quickly pay any utility or service bill using your available <br />
        credit balance
        </span>
      </div>
    </div>
  );
};

export default SimpleAsCard;
