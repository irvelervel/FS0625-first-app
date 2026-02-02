// LE PROPS NEI COMPONENTI REACT
// una prop è un meccanismo che ci permette di "riciclare" un componente variandone
// piccole caratteristiche di invocazione in invocazione

// l'idea è che il contenuto di questo bottone si vada a cambiare ad ogni utilizzo

const MyButton = function (props) {
  console.log('PROPS', props)
  // props è sempre UN OGGETTO
  // conterrà sempre TUTTE LE PROP RICEVUTE
  // sono le proprietà dell'oggetto "props"
  return <button className={props.customClass}>{props.label}</button>
}

export default MyButton
