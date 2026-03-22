// IncrementeurEffet.js
import { useState, useEffect } from 'react';

function IncrementeurEffet() {
  const [total, setTotal] = useState(0);

  useEffect(() => {
    console.log(`Nombre de clics enregistres : ${total}`);
  }, [total]);

  return (
    <div>
      <p>Total des clics : {total}</p>
      <button onClick={() => setTotal(total + 1)}>
        Cliquer et observer la console
      </button>
    </div>
  );
}

export default IncrementeurEffet;