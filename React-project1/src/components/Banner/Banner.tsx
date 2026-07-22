import React from 'react'
import { CollectionImg } from '../../image'

const Banner = () => {
  return (
    <div className='bg-white dark:bg-gray-900 py-10 lg:py-14  '>
      <div className='container'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-8 items-center '>
            <div className='dark:text-white space-y-4 text-center lg:text-left '>
                <div>
                {/* left */}
                <span className='section-btn'>Limited Time Offer</span>
                </div>
                <h1 className='text-3xl md:text-4xl lg:text-5xl font-bold **:'>Summer Sale <span className='text-primary block'>Up to 50% Off</span> </h1>
                <p className='text-gray-600 dark:text-gray-400 text-sm lg:text-lg mx-auto lg:mx-0'>Grab your favorite style before they're gone. Preminum Quality fashion at unbeatable prices.</p>

<div className='flex flex-col sm:flex-row gap-3 '>
    <button className='primary-btn'>Shop Now</button>
    <button className='secondary-btn'> View Collection</button>
</div>
            </div>
            {/* right */}
            <div className='relative'>
                <div className='bg-white dark:bg-gray-800 p-4 lg:p-6 rounded-2xl shadow-xl'>
                    <img src={CollectionImg} alt="image" className='w-full max-h-[280px] lg:max-h-[380px] object-contain mx-auto hover:scale-105 duration-500 rounded-2xl '/>
                    <div className='absolute bg-primary top-2 right-4 lg:right-0 h-12 w-12 lg:h-20 lg:w-20 flex justify-center items-center text-xs lg:text-base font-bold rounded-full shadow-xl'>
                        50% <br />OFF 
                    </div>
                    
                </div>
            </div>
        </div>
      </div>

    </div>
  )
}

export default Banner
