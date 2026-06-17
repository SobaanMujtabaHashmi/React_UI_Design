import React from 'react'
import LeftContainer from './LeftContainer'
import RightContainer from './RightContainer'

const Center = (props) => {
  return (
    <div className='h-[90vh] w-full flex justify-between items-center gap-10 px-18'>
        <LeftContainer />
        <RightContainer cardscontent={props.cardscontent} />
    </div>
  )
}

export default Center