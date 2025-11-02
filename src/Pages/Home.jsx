import React from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import { Outlet } from 'react-router';

const Home = () => {
    return (
        <div>
            <header>
                <Navbar></Navbar>
            </header>
            
                <Outlet></Outlet>
            
            <footer>
                <Footer></Footer>
            </footer>
        </div>
    );
};

export default Home;