// ho creato questo file per contenere 1 componente React
// il nome del file è scritto in nomenclatura "PascalCase" e l'estensione è .jsx

// un componente React è un pezzo di interfaccia che vive in autonomia
// e può venire scritto in DUE FORME

// a) un componente creato con una CLASSE (più complessi, più funzionalità)
// b) un componente creato con una FUNZIONE (più semplici, meno funzionalità)

// creiamo per prova un componente a funzione -> b)

// un componente a funzione non è altro che una funzione JS che ritorna del JSX

// creiamo il nome della funzione come il nome del file
// come funzione normale o freccia
const Title = function () {
  return (
    <div>
      <h2>COMPONENTE A FUNZIONE</h2>
    </div>
  )
}

// ogni volta che create un componente lo dovete ESPORTARE, in questo modo
// lo potrete utilizzare in altri file/componenti
export default Title
