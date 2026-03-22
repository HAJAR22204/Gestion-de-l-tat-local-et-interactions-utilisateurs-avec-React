// App.js
import Incrementeur from './Incrementeur';
import AfficheurMessage from './AfficheurMessage';
import SaisieUtilisateur from './SaisieUtilisateur';
import IncrementeurEffet from './IncrementeurEffet';
import TexteDynamique from './TexteDynamique';
import FormulaireInscription from './FormulaireInscription';
import CompteurTitre from './CompteurTitre';

function App() {
  return (
    <div>
      <Incrementeur />
      <AfficheurMessage />
      <SaisieUtilisateur />
      <IncrementeurEffet />
      <TexteDynamique />
      <FormulaireInscription />
      <CompteurTitre />
    </div>
  );
}

export default App;