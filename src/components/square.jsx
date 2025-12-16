import React from 'react'
import './square.css'
export default function square({value,onSquareclick}) {

  return (
    <div>
      <button className='squre' onClick={onSquareclick}>{value}</button>
    </div>
  )
}
