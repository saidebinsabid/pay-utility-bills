import React from 'react';

const BillsDetailsCard = ({bills}) => {
    const {
        id,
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
    return (
        <div className="relative flex flex-col bg-base-200 rounded-2xl shadow-md p-6 mb-4 items-center gap-6 max-w-2xl mx-auto">
          <span className="absolute right-8 bg-red-200 px-3 rounded-2xl">Due Bill</span>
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
          <button className="mt-2 px-2 py-2 w-44 bg-green-600 hover:bg-green-700 text-white rounded">
            Pay Bill
          </button>
        </div>
      </div>
    );
};

export default BillsDetailsCard;