import React, { Suspense } from 'react';
import Loading from '../Pages/Loading';
import UseCaseCard from './UseCaseCard';
const useCasePromise = fetch('/useCase.json').then((res) => res.json());
const UseCase = () => {
    return (
        <div className='w-11/12 mx-auto my-24'>
            <h1 className='text-3xl font-semibold text-center mb-8'>Why should you Choose Zap<span className="text-green-500">My</span>Bill</h1>
            <Suspense fallback={<Loading></Loading>}>
                <UseCaseCard useCasePromise={useCasePromise}></UseCaseCard>
            </Suspense>
        </div>
    );
};

export default UseCase;