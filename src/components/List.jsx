import { Component } from 'react'
// a) componente a CLASSE

class List extends Component {
  // il metodo render è obbligatorio nei componenti a classe
  render() {
    // dentro render ritornare il JSX
    return (
      <div>
        {/* this.props è un oggetto contenente TUTTE le props del componente,
        lo stesso oggetto che troveremmo nei componenti a funzione */}
        <h3>{this.props.titleText}</h3>
        <ul>
          <li>Primo</li>
          <li>Secondo</li>
          <li>Terzo</li>
        </ul>
      </div>
    )
  }
}

// ogni componente va ESPORTATO (meglio come default)
export default List
