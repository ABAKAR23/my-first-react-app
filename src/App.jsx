import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Greeting from './components/Greeting';

function App() {
  const dateActuelle = new Date().toLocaleString(); // On peut stockerdans une variable
 return (
 <div className="container mt-3">
 {/* On passe les props 'prenom' et 'nom' */}
 <Greeting prenom="Aminata" nom="Traoré" />
 {/* On peut réutiliser le composant avec d'autres props */}
 <Greeting prenom="Amadou" />
 <Greeting /> {/* Utilisera les valeurs par défaut */}
 <h1 className="text-primary">Bienvenue dans mon application React!</h1>
 <h1>Formation D-CLIC, Niveau Approfondi</h1>
 <p className="lead">
 La date et l'heure actuelles sont : {dateActuelle}
 </p>
 </div>

 )
}

export default App
