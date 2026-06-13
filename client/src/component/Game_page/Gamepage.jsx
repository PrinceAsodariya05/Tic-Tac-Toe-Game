import React from 'react'
import './Gamepage.css'
import Square from '../square/Square'
import Username from '../Ussername/Username'

const randerFrom = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8]
]

const Gametpage = () => {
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
          randerFrom.map(arr =>
            arr.map(e => {
              return <Square />
            })
          )
        };
      </div>

    </div>
  )
}

export default Gametpage