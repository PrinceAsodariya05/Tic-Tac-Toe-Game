import React from 'react'
import './Gamepage.css'
import Square from '../square/Square'
import Username from '../Ussername/Username'
import { useState } from 'react'

const randerFrom = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8]
]

const Gametpage = () => {

const [gameState ,setGameState] = useState(randerFrom);


  return (
    <div className='main_div'>
      <div>
        <Username/>
      </div>
      <div className='heading'>
        <h1 >TICK TAC TOE</h1>
      </div>
      <div className='board'>
        {
          gameState.map(arr =>
            arr.map(e => {
              return <Square 
              setGameState ={setGameState}
              id={e}
              key={e} />
            })
          )
        };
      </div>

    </div>
  )
}

export default Gametpage