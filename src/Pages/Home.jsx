import React, { use, useEffect } from 'react';
import Hero from '../Components/Hero';
import OrganizationCarousel from '../Components/OrganizationCarousel';
import UseCase from '../Components/UseCase';
import SimpleAs from '../Components/SimpleAs';
import { AuthContext } from '../Provider/AuthProvider';
import { useLocation } from 'react-router';
import { toast } from 'react-toastify';
import { Faq } from '../Components/Faq';
import UserReview from '../Components/UserReview';

const Home = () => {
    const {user} = use(AuthContext)
    const location = useLocation();
  useEffect(() => {
    if (location.state?.toastMessage) {
      toast.success(location.state.toastMessage);
    }
  }, [location]);
    return (
        <div>
            <Hero></Hero>
            <OrganizationCarousel></OrganizationCarousel>
            {
                user &&(
                    <>
                    <UseCase></UseCase>
                    <SimpleAs></SimpleAs>
                    <UserReview></UserReview>
                    <Faq></Faq>
                    </>
                )
            }
        </div>
    );
};

export default Home;