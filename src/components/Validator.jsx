import { useState } from 'react'
import { validateIdentifiers } from '../utils/validation'
import './Validator.css'

function Validator({ onValidate }) {
  const [identifiers, setIdentifiers] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const results = validateIdentifiers(identifiers)
    onValidate(results)
  }

  return (
    <main className="validator">
      <section className="validator__card" aria-labelledby="validator-title">
        <div className="validator__heading">
          <span className="validator__eyebrow">Business Identifier Check</span>
          <h1 id="validator-title">Validate Your Business Identifiers</h1>
          <p>Enter one CIN or LLPIN per line to check its format.</p>
        </div>

        <form className="validator__form" onSubmit={handleSubmit}>
          <label className="validator__label" htmlFor="business-identifiers">
            CIN or LLPIN
          </label>
          <textarea
            id="business-identifiers"
            className="validator__textarea"
            value={identifiers}
            onChange={(event) => setIdentifiers(event.target.value)}
            placeholder="Enter one CIN or LLPIN per line..."
            rows={8}
          />

          <button className="validator__button" type="submit">
            Validate
          </button>
        </form>
      </section>
    </main>
  )
}

export default Validator
