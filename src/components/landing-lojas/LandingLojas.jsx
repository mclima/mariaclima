import Hero from "./components/Hero/Hero";
import WhyWebsite from "./components/WhyWebsite/WhyWebsite";
import Projects from "./components/Projects/Projects";
import HowIWork from "./components/HowIWork/HowIWork";
import SpecialOffer from "./components/SpecialOffer/SpecialOffer";
import About from "./components/About/About";
import Contact from "./components/Contact/Contact";
import CTA from "./components/CTA/CTA";
import Testimonials from "./components/Testimonials/Testimonials";
import FAQ from "./components/FAQ/FAQ";
import Results from "./components/Results/Results";
import Footer from "./components/Footer/Footer";
import Scroller from "./components/Scroller";

const LandingPage = () => {
    return (
        <>
            <Scroller />
            <Hero />
            <Results />
            <WhyWebsite />
            <Projects />
            <HowIWork />
            <Testimonials />
            <SpecialOffer />
            <About />
            <FAQ />
            <Contact />
            <CTA />
            <Footer />
        </>
    );
};

export default LandingPage;