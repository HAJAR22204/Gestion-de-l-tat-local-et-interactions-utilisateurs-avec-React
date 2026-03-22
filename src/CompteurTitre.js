// CompteurTitre.js
import { useState, useEffect } from 'react';

function CompteurTitre() {
  const [clics, setClics] = useState(0);

  useEffect(() => {
    document.title = `${clics} clic(s) enregistre(s)`;
  }, [clics]);

  return (
    <div>
      <p>Nombre de clics : {clics}</p>
      <button onClick={() => setClics(clics + 1)}>
        Cliquer et observer le titre
      </button>
    </div>
  );
}

export default CompteurTitre;