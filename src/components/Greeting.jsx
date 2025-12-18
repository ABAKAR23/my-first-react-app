import React from 'react'; // Import nécessaire pour utiliser JSX
function Greeting({ prenom = "Visiteur", nom = "D-CLIC" }) {
 return <h1 className="alert alert-info">Bonjour {prenom} {nom} !</h1>;
}
export default Greeting;

