import { useState, useEffect } from 'react';
import data from '../../../../data/homepage/floating-nav-data';
import Nav from './Nav';

const FloatingNav = () => {
  const [activeSection, setActiveSection] = useState('header');

  useEffect(() => {
    const sections = ['header', 'portfolio', 'skills', 'about', 'contact'];
    
    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px',
      threshold: 0
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((sectionId) => {
      const element = document.getElementById(sectionId);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      sections.forEach((sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
          observer.unobserve(element);
        }
      });
    };
  }, []);

  return (
    <ul id="floating__nav">
      <div className='scrollspy'>
        {data.map(item => (
          <Nav 
            key={item.id} 
            item={item} 
            className={activeSection === item.link.replace('#', '') ? 'active' : ''}
          />
        ))}
      </div>
    </ul>
  );
}

export default FloatingNav;
