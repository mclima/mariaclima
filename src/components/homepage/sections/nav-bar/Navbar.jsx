import { useEffect } from "react";
import Image from 'next/image';
import data from '../../../../data/homepage/navbar-data';
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Helper function to safely execute DOM operations and resolve bug in FF
const safelyExecute = (fn) => {
  try {
    return fn();
  } catch (error) {
    console.warn('ScrollTrigger operation failed:', error);
    return null;
  }
};

const Navbar = () => {

  gsap.registerPlugin(ScrollTrigger);
 
  //FIX MENU POSITION ON SCROLL
  useEffect(() => {
    safelyExecute(() => {
      ScrollTrigger.create({
          trigger: "nav",
          start: 'top top',
          end: 'max',
          pin: true,
          pinSpacing: false,
          toggleClass: 'mcl-active'
      });
    });
  }, []);

  return (
    <nav>
      <div className="container nav__container">
        <ul className="nav__menu">
          {
            data.map(item => item.id === 2 ? <li key={item.id}><a href={item.link}><Image src={item.title} alt='Home' width={40} height={40} style={{ width: 'auto', height: 'auto' }} /></a></li> : <li key={item.id}><a href={item.link}>{item.title}</a></li>)
          }
        </ul>
      </div>
    </nav>

  );
}

export default Navbar;
