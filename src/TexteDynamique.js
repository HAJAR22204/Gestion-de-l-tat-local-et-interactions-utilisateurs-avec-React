// TexteDynamique.js
import { useState } from 'react';

const messages = [
  'Cliquez pour commencer',
  'Premier clic effectue',
  'Deuxieme clic effectue',
  'Troisieme clic effectue',
  'Vous avez beaucoup clique !'
];

function TexteDynamique() {
  const [index, setIndex] = useState(0);

  function avancer() {
    if (index < messages.length - 1) {
      setIndex(index + 1);
    }
  }

  return (
    <div>
      <p>{messages[index]}</p>
      <button onClick={avancer}>Clic suivant</button>
    </div>
  );
}

export default TexteDynamique;