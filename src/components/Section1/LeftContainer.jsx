import React from 'react'
import 'remixicon/fonts/remixicon.css'
import HeroText from './HeroText'
import Arrow from './Arrow'

const LeftContainer = () => {
  return (
    <div className='w-1/3 h-full flex justify-between flex-col'>
        <HeroText />
        <Arrow />
    </div>
  )
}

export default LeftContainer