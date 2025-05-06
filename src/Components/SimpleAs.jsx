import React from 'react';
import SimpleAsCard from './SimpleAsCard';

const SimpleAs = () => {
    return (
       <div className='bg-slate-200'>
         <div className='my-24 w-11/12 mx-auto pt-12 pb-16 space-y-6'>
              <h1 className='text-3xl font-semibold text-center'>As Simple As 1-2-3</h1>
              <p className='text-center text-lg text-gray-600'>No hassle, no confusion – just three simple steps to get <br /> started.</p>
            <SimpleAsCard></SimpleAsCard>
        </div>
       </div>
    );
};

export default SimpleAs;