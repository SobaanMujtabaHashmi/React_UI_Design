import React from 'react'
import Navbar from './Navbar'
import Center from './Center'

const Section1 = (props) => {
  return (
    <div className='h-screen w-full'>
        <Navbar />
        <Center cardscontent={props.cardscontent} />
    </div>
  )
}

export default Section1