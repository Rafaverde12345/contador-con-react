import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

function App() {

  const [numero,setNumero] = useState(0) 

  function agg() {
    setNumero(numero + 1)
  }


  return (
    

    <div>
      <h1>Contador</h1>
      <p>{numero}</p>
      <button onClick={agg}>Mais</button>
    </div>
  );
}

export default App;
