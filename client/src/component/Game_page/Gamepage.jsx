import React from 'react'
import './Gamepage.css'
import Square from '../square/Square'
import Username from '../Ussername/Username'
import { useState } from 'react'
import { useEffect } from 'react'

const randerFrom = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8]
]

const Gametpage = () => {

  const [gameState, setGameState] = useState(randerFrom);
  const [currentplayer, setCurrentplayer] = useState('circle')
  const [finish, setFinish] = useState(false)


  const winner = () => {
    for (let raw = 0; raw < gameState.length; raw++) {
      if (gameState[raw][0] && gameState[raw][0] === gameState[raw][1] && gameState[raw][0] === gameState[raw][2]) {
        return gameState[raw][0]
      }
    }

    for (let col = 0; col < gameState.length; col++) {
      if (gameState[0][col] && gameState[0][col] === gameState[1][col] && gameState[0][col] === gameState[2][col]) {
        return gameState[0][col]
      }
    }
  }


  useEffect(() => {
    const win = winner();
    if (win === 'circle' || win === 'cross') {
      setfinish(winner)
    }
  }, [gameState]);


  return (
    <div className='main_div'>
      <div>
        <Username />
      </div>
      <div className='heading'>
        <h1 >TICK TAC TOE</h1>
      </div>
      <div className='board'>
        {
          gameState.map((arr, rIndex) =>
            arr.map((e, cIndex) => {
              return <Square
                finish={finish}
                setFinish={setFinish}
                setGameState={setGameState}
                currentplayer={currentplayer}
                setCurrentplayer={setCurrentplayer}
                id={rIndex * 3 + cIndex}
                key={e} />
            })
          )
        };
      </div>

    </div>
  )
}

export default Gametpage