import React from 'react';
import logo from './logo.svg';
import './App.css';
import {Greet } from './components/greet'
import {PersonList} from './components/person'

function App() {

const persons = [
  {
    first:'Ankit',
    last:'Belbase',
  },
  {
    first:'Usha', 
    last:'Belbase',
  },
  {
    first:'Ram',
    last:'Belbase',
  }
]



  return (
    <div className="App">
      <PersonList names={persons} />
    </div>
  );
}

export default App;
