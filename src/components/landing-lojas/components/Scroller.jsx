import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register the ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// Helper function to safely execute DOM operations
const safelyExecute = (fn) => {
  try {
    return fn();
  } catch (error) {
    console.warn('ScrollTrigger operation failed:', error);
    return null;
  }
};

const Scroller = () => {
    useEffect(() => {
        const elements = document.querySelectorAll('.animate-on-scroll');

        elements.forEach(element => {
            safelyExecute(() => {
                let timeline = gsap.timeline({
                    scrollTrigger: {
                        trigger: element,
                        start: "top 85%",
                        end: "bottom 85%",
                        toggleActions: "play none none reverse"
                    }
                });

                timeline.fromTo(
                    element, 
                    { autoAlpha: 0, y: 60 }, 
                    { duration: 0.8, autoAlpha: 1, y: 0, ease: "power2.out" }
                );
            });
        });

        // Cleanup function
        return () => {
            safelyExecute(() => {
                ScrollTrigger.getAll().forEach(trigger => trigger.kill());
            });
        };
    }, []);

    return null; 
};

export default Scroller;
