import { useState } from 'react';

function AfficheurMessage() {
  const [texte, setTexte] = useState('Appuyez sur le bouton pour afficher un message');

  function modifierTexte() {
    setTexte('Le bouton a bien ete clique, message mis a jour !');
  }

  return (
    <div>
      <p>{texte}</p>
      <button onClick={modifierTexte}>Afficher le message</button>
    </div>
  );
}

export default AfficheurMessage;