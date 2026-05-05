
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import React from 'react'

const OrderCoffee = () => {
  return (
    <>
          <div className="bg-gray-50">
              <div className="container mx-auto">
                  <div className="grid md:grid-cols-2 items-center gap-20">
                      <div className=''>
                          <Image src="/coffee-mid.png" width={600} height={600} />
                      </div>
                      <div className='px-5 md:px-0'>
                          <h2 className='font-extrabold leading-12 text-5xl'>Order Your <br /> Favourite Coffee</h2>
                          <p className='text-justify pe-0 md:pe-20 my-5'>Coffee is a warm and comforting drink enjoyed around the world. It helps people feel fresh and focused. Its rich aroma and taste make every sip special. Coffee brings people together and creates meaningful moments.</p>
                          <Button className="p-6 hover:scale-105 transition-all text-xl cursor-pointer mt-5" >Order Now</Button>
                      </div>
                  </div>
              </div>
      </div>
    </>
  )
}

export default OrderCoffee
