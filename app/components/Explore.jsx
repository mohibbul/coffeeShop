import { Button } from '@/components/ui/button'
import Image from 'next/image'
import React from 'react'

const Explore = () => {
  return (
    <>
          <div className="container max-w-5xl mx-auto my-10">
              <h2 className='text-center text-5xl font-bold'>Explore Our Alowishus</h2>
        <p className='text-lg text-center leading-7 py-5'>Lorem ipsum dolor sit amet consectetur adipisicing elit. <br /> Minus optio quisquam dicta maxime, perferendis veniam!</p>
        <div className="items my-8 grid sm:grid-cols-2 md:grid-cols-3 space-x-5">
          <div className="items-box shadow-lg cursor-pointer p-8 rounded-lg">
            <h3 className='font-bold text-3xl '>Our Catering</h3>
            <p className='text-gray-500 py-3'>Lorem ipsum dolor sit amet dolor consectetur.</p>
            <div  className='text-center w-full flex justify-center py-4'>
              <Image src='/icon1.png' alt='' width={200} height={200} />
            </div>
            <div className='text-center'>
               <Button className="p-6 hover:scale-105 transition-all text-xl cursor-pointer" >Order Cathering</Button>
           </div>
          </div>
          <div className="items-box shadow-lg cursor-pointer p-8 rounded-lg">
            <h3 className='font-bold text-3xl '>The Food</h3>
            <p className='text-gray-500 py-3'>Lorem ipsum dolor sit amet dolor consectetur.</p>
            <div  className='text-center w-full flex justify-center py-4'>
              <Image src='/icon2.png' alt='' width={200} height={200} />
            </div>
            <div className='text-center'>
               <Button className="p-6 hover:scale-105 transition-all text-xl cursor-pointer" >Food Menu</Button>
           </div>
          </div>
          <div className="items-box shadow-lg cursor-pointer p-8 rounded-lg">
            <h3 className='font-bold text-3xl '>The Getato</h3>
            <p className='text-gray-500 py-3'>Lorem ipsum dolor sit amet dolor consectetur.</p>
            <div  className='text-center w-full flex justify-center py-4'>
              <Image src='/icon3.png' alt='' width={200} height={200} />
            </div>
            <div className='text-center'>
               <Button className="p-6 hover:scale-105 transition-all text-xl cursor-pointer" >Discover More</Button>
           </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Explore
