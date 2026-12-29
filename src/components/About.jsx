import './About.css'

const steps = [
  {
    number: '01',
    title: 'Enter identifiers',
    description: 'Enter CIN or LLPIN identifiers, one per line.',
  },
  {
    number: '02',
    title: 'Validate the format',
    description: 'Click Validate to check each identifier’s structure.',
  },
  {
    number: '03',
    title: 'Review and export',
    description: 'Review the results and export them as a CSV file.',
  },
]

function About() {
  return (
    <section className="about" aria-labelledby="about-title">
      <div className="about__container">
        <header className="about__intro">
          <span className="about__eyebrow">About the checker</span>
          <h1 id="about-title">About FileSure</h1>
          <p>
            FileSure checks the structural format of Corporate Identification
            Numbers (CIN) and Limited Liability Partnership Identification
            Numbers (LLPIN). It helps you review identifier formats and organize
            the results in one place.
          </p>
        </header>

        <section className="about__how-it-works" aria-labelledby="how-title">
          <div className="about__section-heading">
            <span className="about__eyebrow">A simple process</span>
            <h2 id="how-title">How It Works</h2>
          </div>

          <ol className="about__steps">
            {steps.map((step) => (
              <li className="about__step" key={step.number}>
                <span className="about__step-number" aria-hidden="true">
                  {step.number}
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <aside className="about__disclaimer" aria-label="Important limitation">
          <span className="about__disclaimer-mark" aria-hidden="true">
            !
          </span>
          <p>
            FileSure performs format validation only. It does not verify actual
            MCA registration, company existence, or current registration status.
          </p>
        </aside>
      </div>
    </section>
  )
}

export default About
