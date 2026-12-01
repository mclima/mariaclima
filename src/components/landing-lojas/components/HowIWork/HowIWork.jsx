import data from '../../../../data/landing-lojas/how-i-work-data'

const HowIWork = () => {
  return (
    <section className="how-i-work">
      <div className="container how-i-work__container">
          <h2 className="animate-on-scroll">Como Trabalhamos</h2>
          <p className="section-subtitle animate-on-scroll">
            Um processo simples e transparente, do início ao fim.
          </p>
        <div className="how-i-work__timeline">
          {data.map((step, index) => (
            <div key={step.id} className="timeline-step animate-on-scroll">
    <div className="timeline-step__left">
        <div className="timeline-step__number">
            {index + 1}
        </div>
    </div>

    <div className="timeline-step__content">
        <h3 className="timeline-step__title">
            {step.title}
        </h3>

        <p className="timeline-step__desc">
            {step.desc}
        </p>
    </div>
</div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowIWork
