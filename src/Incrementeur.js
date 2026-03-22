import { useState } from 'react';

function Incrementeur() {
  const [valeur, setValeur] = useState(0);

  function augmenter() {
    setValeur(valeur + 1);
  }

  return (
    <div>
      <p>Nombre de clics : {valeur}</p>
      <button onClick={augmenter}>Ajouter un clic</button>
    </div>
  );
}

export default Incrementeur;