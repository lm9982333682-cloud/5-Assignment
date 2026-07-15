import React from 'react'

const Our = ({titile}) => {
  return (
      <div className='max-w-350 mx-auto lg:px-4 px-4 ' >
          <p className="relative top-[76%] text-sm uppercase text-zinc-700">
               {titile}
          </p>
          <hr className='mt-2 border-[0.3px] border-[#e4e4e7] ' />
    </div>
  )
}

export default Our
