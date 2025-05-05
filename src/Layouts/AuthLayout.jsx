import React from 'react';
import NavBar from '../Components/NavBar';
import { Outlet } from 'react-router';
import Footer from '../Components/Footer';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const AuthLayout = () => {
    return (
        <>
            <header>
                <NavBar></NavBar>
            </header>
            <ToastContainer position="left" autoClose={2000} />
            <main className='min-h-[calc(100vh-288px)]'>
                <Outlet></Outlet>
            </main>
            <footer>
                <Footer></Footer>
            </footer>
           
        </>
    );
};

export default AuthLayout;