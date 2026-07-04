import { useRef } from 'react'
import data from '../../../../data/homepage/skills-data'
import Card from '../../components/Card'
import Scroller from '../../components/Scroller'

const Skills = () => {
  const triggerRef = useRef()
  return (
    <section id="skills" ref={triggerRef}>
      <Scroller triggerRef={triggerRef} />
      <h2>Skills</h2>
      <h4>FULL-STACK WEB DEVELOPMENT EXPERTISE</h4>
      <p className="scrollEl">
        With 15+ years of professional experience, Maria delivers production-ready,
        scalable web solutions across the full stack. She specializes in WordPress
        development (35+ sites including healthcare industry clients), modern React
        applications, and full-stack development with Python and PHP. Her expertise
        spans responsive frontend design, backend integration, database management,
        and performance optimization—delivering clean code with fast execution and
        minimal rework.
      </p>
      <div className="skills skills__container">
        {data.map((item) => (
          <Card key={item.id} className="skill light scrollEl">
            <div className="skill__icon">{item.icon}</div>
            <div className="skill__details">
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}

export default Skills
