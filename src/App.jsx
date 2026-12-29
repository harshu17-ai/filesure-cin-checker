
import { useState } from 'react'
import Header from './components/Header'
import Validator from './components/Validator'
import Results from './components/Results'
import About from './components/About'
import './App.css'

function App() {
  const [validationResults, setValidationResults] = useState([])

  return (
    <>
      <Header />

      <main className="main-content">
        <Validator onValidate={setValidationResults} />
        <Results results={validationResults} />
        <About />
      </main>
    </>
  )
}

export default App
