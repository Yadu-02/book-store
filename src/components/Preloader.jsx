import React from 'react'

function Preloader() {
  return (
    <div className='h-screen w-screen content-center flex items-center justify-center'>
      <img className='w-[200px] h-[150px]' src="https://i.pinimg.com/originals/e1/59/25/e15925c931a81678a3c2e0c0a40db781.gif" alt="Preloader" />
    </div>
  )
}

export default Preloader