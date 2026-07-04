import { useRef } from 'react'
import Image from 'next/image'
import Card from '../../components/Card'
import Scroller from '../../components/Scroller'
import data from '../../../../data/homepage/about-data'

const About = () => {
  const triggerRef = useRef()
  return (
    <section id="about" ref={triggerRef}>
      <Scroller triggerRef={triggerRef} />
      <div className="about about__container">
        <div className="about__left">
          <div className="about__portrait">
            <Image src="/images/Maria-Lima.webp" alt="Maria Lima" width={500} height={500} style={{ width: '100%', height: 'auto', display: 'block' }} />
          </div>
        </div>
        <div className="about__right scrollEl">
          <h2>About Maria</h2>
          <div className="about__cards">
            {data.map((item) => (
              <Card key={item.id} className="about__card">
                <span className="about__card-icon">{item.icon}</span>
                <h5>{item.title}</h5>
                <small>{item.desc}</small>
              </Card>
            ))}
          </div>
          <div>
            <p className="scrollEl">
              Maria graduated with a BS in Computer Information Systems from
              Mercy University and obtained certifications in Web
              Development and Web Front-end II from NYU School of Professional Studies. She regularly educates herself on the newest
              technologies to keep up with the latest trends and tools in web
              development and design.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
