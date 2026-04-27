'use client'
import React from 'react'
import Image from 'next/image'
import { events } from '../lib/constants';



const ExxplorBtn = () => {

  const handleClick = ()=> {
      console.log('btn clicked')
  }

  return (
    <button onClick={()=> handleClick()} className='mt-7 mx-auto flex justify-center items-center flex-row bg-white/20 backdrop:blur-3xl py-3 w-full max-w-2xl rounded-full max-md:w-[80%]
    'type='button' id='explore_btn' >
      <a href="#events" className='flex justify-center items-center flex-row gap-x-1 '>
        ExxplorBtn
        <Image src={'/icons/arrow-down.svg'} alt='arrow-down' width={20} height={20} />
      </a>
    </button>
  )
}

export default ExxplorBtn
