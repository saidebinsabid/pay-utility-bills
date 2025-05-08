import React from 'react';
import { MdArrowForwardIos } from "react-icons/md";
const UserReview = () => {
    return (
        <div className='w-11/12 mx-auto my-24'>
            <div className='mb-6'>
            <h2 className="text-3xl font-semibold text-center mb-6">
            What people are saying about Zap<span className="text-green-500">My</span>Bill
          </h2>
          <p className="text-base text-gray-700 md:text-lg text-center">
          The bill payment experience that everyone’s buzzing about.
          </p>
        </div>
        <div className='flex flex-col md:flex-row gap-4'>
            <div className='bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition-shadow space-y-4 text-center'>
                <h1 className='text-lg'>“ZapMyBill made my life so much easier! I used to juggle multiple apps to pay my utility, electricity, and card bills — now I do it all in one place. The interface is simple, and I love that I can log in with Google. Highly recommended!”</h1>
                <p className='text-lg text-slate-800 font-bold'>Sarah Ahmed</p>
                <p className='text-gray-500'>Marketing Executive at Creative Pulse Ltd</p>
            </div>
            <div className='bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition-shadow space-y-4 text-center'>
                <h1 className='text-lg'>“Paying bills used to be a headache, but ZapMyBill changed that. I just log in, select my bill type, and pay using my credit balance in seconds. It’s fast, secure, and just works. Couldn’t ask for more!”</h1>
                <p className='text-lg text-slate-800 font-bold'>Tahmid Hossain</p>
                <p className='text-gray-500'>Software Engineer at TechHive Solutions</p>
            </div>
        </div>
        <div className='flex  gap-2 items-center justify-center mt-12 text-green-500'>
        <p>See more people Review</p>
        <MdArrowForwardIos size={18}/>
        </div>
        </div>
    );
};

export default UserReview;