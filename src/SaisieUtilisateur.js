// SaisieUtilisateur.js
import { useState } from 'react';

function SaisieUtilisateur() {
  const [prenom, setPrenom] = useState('');

  function gererChangement(event) {
    setPrenom(event.target.value);
  }

  function gererSoumission(event) {
    event.preventDefault();
    alert(`Prenom saisi : ${prenom}`);
  }

  return (
    <form onSubmit={gererSoumission}>
      <label>
        Prenom :
        <input type="text" value={prenom} onChange={gererChangement} />
      </label>
      <button type="submit">Valider</button>
    </form>
  );
}

export default SaisieUtilisateur;
