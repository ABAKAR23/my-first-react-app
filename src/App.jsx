import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Greeting from './components/Greeting';

function App() {
 return (
 <div>
  <Greeting /> {/* Utilisation de notre composant */}
 <h1>Bienvenue dans mon application React!</h1>
 <h1>Formation D-CLIC, Niveau Approfondi</h1>
 <p>
 La date et l'heure actuelles sont : {new
 Date().toLocaleString()}
 </p>
 </div>
 )
}

export default App
