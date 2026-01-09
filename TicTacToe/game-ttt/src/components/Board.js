import React, { useState } from "react";
import Square from "./Square";

const Board = () => {
  const [state, setState] = useState(Array(9).fill(null));

  const [isXTurn, setisXTurn] = useState(true);

  const handleClick = (index) => {
    if(state[index] !== null){
      return;
    } 
    const copyState = [...state];
    copyState[index] = isXTurn ? "X" : "O";
    setState(copyState);
    setisXTurn(!isXTurn);
  };

  const checkWinner = () => {
    const winnerLogic = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let logic of winnerLogic) {
      const [a, b, c] = logic;
      if (state[a]!== null &&state[a] === state[b] && state[a] === state[c]) {
        return state[a];
      }
    }
    return false;
  };

  const isWinner = checkWinner();

  const handlerestart = () =>{
    setState(Array(9).fill(null));
  }

  return (
    <>
      {isWinner ? (
        <>
        <div className="winnerDisplayContainer">
        <h2 id="displayWinner">Congracts , {isWinner} is the winner</h2>
        <span>
        <button id="playAgainButton" onClick= {()=>{handlerestart()}}>Play Again </button>
        </span>
        </div>
          
        </>
      ) : (
        <>
          <div className="container">

            <h3 class="playerTurn">Player {isXTurn ? "X" : "O"} turn to Start.... </h3>
            <div className="wrapper">
              <div className="row-container">
                <Square onClick={() => handleClick(0)} value={state[0]} />
                <Square onClick={() => handleClick(1)} value={state[1]} />
                <Square onClick={() => handleClick(2)} value={state[2]} />
              </div>
              <div className="row-container">
                <Square onClick={() => handleClick(3)} value={state[3]} />
                <Square onClick={() => handleClick(4)} value={state[4]} />
                <Square onClick={() => handleClick(5)} value={state[5]} />
              </div>
              <div className="row-container">
                <Square onClick={() => handleClick(6)} value={state[6]} />
                <Square onClick={() => handleClick(7)} value={state[7]} />
                <Square onClick={() => handleClick(8)} value={state[8]} />
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Board;
