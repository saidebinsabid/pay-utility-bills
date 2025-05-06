import React, { use } from 'react';
import Hero from '../Components/Hero';
import OrganizationCarousel from '../Components/OrganizationCarousel';
import UseCase from '../Components/UseCase';
import SimpleAs from '../Components/SimpleAs';
import { AuthContext } from '../Provider/AuthProvider';

const Home = () => {
    const {user} = use(AuthContext)

    return (
        <div>
            <Hero></Hero>
            <OrganizationCarousel></OrganizationCarousel>
            {
                user &&(
                    <>
                    <UseCase></UseCase>
                    <SimpleAs></SimpleAs>
                    </>
                )
            }
        </div>
    );
};

export default Home;