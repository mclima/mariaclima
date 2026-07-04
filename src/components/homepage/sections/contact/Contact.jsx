import { useRef } from 'react';
import data from '../../../../data/homepage/contact-data';
import Scroller from '../../components/Scroller';

const Contact = () => {
  const triggerRef = useRef();
  return (
    <section id="contact" ref={triggerRef}>
        <Scroller  triggerRef={triggerRef} />
        <h2>Contact</h2>
        <h4>WOULD YOU LIKE TO CONTACT US?</h4>
        <p className="scrollEl">Feel free to connect with Maria. She welcomes inquiries, collaborations, and discussions related to her work and expertise in frontend web&nbsp;development.</p>
        <div className="container contact__container scrollEl">
          {
            data.map(item => (
              <a key={item.id} href={item.link} target="_blank" rel="noopener noreferrer">{item.icon}</a>
            ))
          }
        </div>
    </section>
  );
}

export default Contact;
