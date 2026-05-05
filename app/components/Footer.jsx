import Image from 'next/image'
import React from 'react'

const Footer = () => {
  return (
    <>
          <div className="container mx-auto py-10">
              <div className="grid sm:grid-cols-1 md:grid-cols-2 text-center">
                  <div className=''>
                      <Image className='cursor-pointer' src="/logo.png" width={200} height={200} />
                      <ul className='flex py-4'>
                          <li className='px-2 text-xs sm:px-4 md:px-2 lg:px-4 sm:text-base font-bold'><a href="#">Cafe Menu</a></li>
                          <li className='px-2 text-xs sm:px-4 md:px-2 lg:px-4 sm:text-base font-bold'><a href="#">About Us</a></li>
                          <li className='px-2 text-xs sm:px-4 md:px-2 lg:px-4 sm:text-base font-bold'><a href="#">Find Us</a></li>
                          <li className='px-2 text-xs sm:px-4 md:px-2 lg:px-4 sm:text-base font-bold'><a href="#">Alowishus Catering</a></li>
                      </ul>
                  </div>
                  <div>
                      <h5 className='text-xl pb-4 font-bold'>Subscribe to our Newsletter</h5>
                      <form action="">
                          <input className='w-[250] outline-0 border border-gray-300 px-3 py-1' type="email" name="" placeholder='user@gmail.com' id="" />
                      </form>
                  </div>
              </div>
              
          </div><hr />
          <p className='text-center text-base py-8'>© Copyright 2026 Mohibbullah. All Rights Reserved.</p>
    </>
  )
}

export default Footer
