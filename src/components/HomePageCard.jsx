import React from 'react'

function HomePageCard({title, img, link}) {
  return (
    <div className='h-[400px] bg-white z-20 m-3'>
      <div className='text-Black  text-lg xl:text-xl font-semibold ml-4 mt-4'>
      {title}
      </div>
      <div className=' h-[300px] m-4 '>
        <img  
        className='h-[100%] w-[100%] object-cover'
        src={img} alt={`${title}` } />
      </div>
      <div className='text-xs xl:text-sm text-blue-400 ml-4'>
        <a href={link} className='text-blue-500'>Learn More</a>
      </div>
    </div>
  )
}

export default HomePageCard