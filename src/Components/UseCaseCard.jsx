import React, { use } from 'react';
import { FaArrowRight } from "react-icons/fa";
const UseCaseCard = ({useCasePromise}) => {
    const useCases = use(useCasePromise);
    // console.log(useCases);

    return (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
             {useCases.map((item, index) => (
                <div key={index} className="bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition-shadow space-y-4">
                    <img className='w-12 h-12' src={item.icon} alt="" />
                    <h3 className="text-xl font-semibold mb-2">{item.purpose}</h3>
                    <p className="text-gray-600">{item.description}</p>
                   <div className='flex items-center gap-2'>
                   <span className='text-green-500'>Learn More </span>
                   <FaArrowRight size={12} fill=''/>
                   </div>              
                </div>
            ))}
        </div>
    );
};

export default UseCaseCard;