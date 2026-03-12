"use client";
import React from 'react'

const ButtonComponent = ({children, onClick}) => {

  return (
    <button onClick={onClick} className='bg-gray-900 text-white px-7 py-2 rounded-lg border border-gray-800 hover:border-white'>
        {children}
    </button>
  )
}

export default ButtonComponent