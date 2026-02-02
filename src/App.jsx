import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Title from './components/Title'
import List from './components/List'
import MyButton from './components/MyButton'

// Questo file rappresenta il nostro primo COMPONENTE REACT
// Viene montato sull'elemento html "root" in main.jsx

// un componente React può anche semplicemente essere una FUNZIONE JS
// che ritorna del contenuto nel formato JSX

// JSX è una sintassi molto simile al linguaggio HTML con qualche differenza:
// - le classi CSS si danno con l'attributo "className" e non "class", "htmlFor" e non "for" etc.
// - in JSX esiste il tag <></> -> viene chiamato REACT FRAGMENT
// - in JSX è MOLTO SEMPLICE interpolare del contenuto proveniente da variabili
// (perchè basta leggere le variabili direttamente nel JSX con le { })
// vi verrà comodo quando vorrete rispettare la regola che ogni frammento JSX debba
// ritornare un SINGOLO elemento padre ma non volete per forza circondare i vostri contenuti
// con un div, span aggiuntivo

const me = 'Stefano'

const App = function () {
  return (
    <>
      <Title />
      {/* questa sintassi viene definita JSX */}
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React con {me}</h1>
      <List titleText="LA MIA LISTA" />
      <div className="card">
        <h2>
          So già come lavorare nel componente perchè questa struttura sembra
          proprio
          <span className="red"> HTML</span>
        </h2>
      </div>
      <div>
        {/* una prop sta ai component React come gli attributi stanno agli elementi HTML */}
        <MyButton label="VAI AI DETTAGLI" customClass="red" />
      </div>
      <div>
        <MyButton label="LOGIN" customClass="green" />
      </div>
      <div>
        <MyButton label="LOGOUT" customClass="blue" />
      </div>
    </>
  )
}

export default App
