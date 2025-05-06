import React from 'react';
import Hero from '../Components/Hero';
import OrganizationCarousel from '../Components/OrganizationCarousel';
import UseCase from '../Components/UseCase';
import SimpleAs from '../Components/SimpleAs';

const Home = () => {

    return (
        <div>
            <Hero></Hero>
            <OrganizationCarousel></OrganizationCarousel>
            <UseCase></UseCase>
            <SimpleAs></SimpleAs>
        </div>
    );
};

export default Home;