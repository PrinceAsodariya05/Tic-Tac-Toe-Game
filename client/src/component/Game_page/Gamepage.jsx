import React from 'react'
import './Gamepage.css'
import Square from '../square/Square'



const Gametpage = () => {
  return (
    <div className ='main_div'> 
    <div className ='heading'>
      <h1 >TICK TAC TOE</h1>
    </div>
    <div className='board'>
      <Square/>
      <Square/>
      <Square/>
      <Square/>
      <Square/>
      <Square/>
      <Square/>
      <Square/>
      <Square/>
    </div>
        
    </div>
  )
}

export default Gametpage