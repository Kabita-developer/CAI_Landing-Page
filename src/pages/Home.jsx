import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Brands from '../components/Brands';
import Services from '../components/Services';
import CTA from '../components/CTA';
import WorkProcess from '../components/WorkProcess';
import Stats from '../components/Stats';
import Projects from '../components/Projects';
import ScrollingText from '../components/ScrollingText';
import Team from '../components/Team';
import Testimonials from '../components/Testimonials';
import Blog from '../components/Blog';
import Footer from '../components/Footer';

const Home = () => {
    return (
        <div className="relative">
            <Navbar />
            <main>
                <Hero />
                <About />
                <Brands />
                <Services />
                <CTA />
                <WorkProcess />
                <Stats />
                <Projects />
                <ScrollingText />
                <Team />
                <Testimonials />
                <Blog />
            </main>
            <Footer />
        </div>
    );
};

export default Home;
