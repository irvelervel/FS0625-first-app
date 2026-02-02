import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

// Questo file rappresenta il nostro primo COMPONENTE REACT
// Viene montato sull'elemento html "root" in main.jsx

// un componente React può anche semplicemente essere una FUNZIONE JS
// che ritorna del contenuto nel formato JSX

// JSX è una sintassi molto simile al linguaggio HTML con qualche differenza:
// - le classi CSS si danno con l'attributo "className" e non "class", "htmlFor" e non "for" etc.
// - in JSX esiste il tag <></> -> viene chiamato REACT FRAGMENT
// vi verrà comodo quando vorrete rispettare la regola che ogni frammento JSX debba
// ritornare un SINGOLO elemento padre ma non volete per forza circondare i vostri contenuti
// con un div, span aggiuntivo

const App = function () {
  return (
    <>
      {/* questa sintassi viene definita JSX */}
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <h2>
          So già come lavorare nel componente perchè questa struttura sembra
          proprio
          <span className="red"> HTML</span>
        </h2>
      </div>
    </>
  )
}

export default App
