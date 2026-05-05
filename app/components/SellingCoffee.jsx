import { Button } from '@/components/ui/button'
import Image from 'next/image'
import React from 'react'

const SellingCoffee = () => {
  return (
    <div className='py-15 bg-gray-50'>
          <h2 className='text-center font-bold text-4xl '>Best Selling Coffee</h2>
          <p className='text-center py-8 '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus optio<br /> quisquam dicta maxime, perferendis veniam!</p>
          <div className="container mx-auto py-6">
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-16">
                  <div className=" shadow-2xl p-14 cursor-pointer hover:scale-105 transition-all sm:p-3 md:p-14">
                      <div className="grid grid-cols-2 items-end">
                          <div>
                              <p className='text-gray-700 text-lg'>#1 Selling</p>
                          <h5 className='text-3xl font-bold leading-8'>Double <br />Espresso</h5>
                          </div>
                          <div>
                              <Image src="/mid1.png" width={200} height={200} />
                          </div>
                      </div>
                      <p className='text-gray-500 py-5 text-base text-justify'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit dicta alias id, nostrum rerum cum ducimus omnis sequi cumque nam.</p>
                      <div className='grid grid-cols-2 items-center'>
                          <h3 className='font-bold text-3xl mt-4 '>$ 59.99</h3>
                          <Button className="py-5 sm:w-30 w-40 hover:scale-103 transition-all text-xl cursor-pointer mt-5" >Order Now</Button>
                      </div>
                  </div>
                  <div className=" shadow-2xl p-14 cursor-pointer hover:scale-105 transition-all sm:p-3 md:p-14">
                      <div className="grid grid-cols-2 items-end">
                          <div>
                              <p className='text-gray-700 text-lg'>#1 Selling</p>
                          <h5 className='text-3xl font-bold leading-8'>Double <br />Espresso</h5>
                          </div>
                          <div>
                              <Image src="/mid1.png" width={200} height={200} />
                          </div>
                      </div>
                      <p className='text-gray-500 py-5 text-base text-justify'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit dicta alias id, nostrum rerum cum ducimus omnis sequi cumque nam.</p>
                      <div className='grid grid-cols-2 items-center'>
                          <h3 className='font-bold text-3xl mt-4 '>$ 59.99</h3>
                          <Button className="py-5 sm:w-30 w-40  hover:scale-103 transition-all text-xl cursor-pointer mt-5" >Order Now</Button>
                      </div>
                  </div>
                  <div className=" shadow-2xl p-14 cursor-pointer hover:scale-105 transition-all sm:p-3 md:p-14">
                      <div className="grid grid-cols-2 items-end">
                          <div>
                              <p className='text-gray-700 text-lg'>#1 Selling</p>
                          <h5 className='text-3xl font-bold leading-8'>Double <br />Espresso</h5>
                          </div>
                          <div>
                              <Image src="/mid1.png" width={200} height={200} />
                          </div>
                      </div>
                      <p className='text-gray-500 py-5 text-base text-justify'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit dicta alias id, nostrum rerum cum ducimus omnis sequi cumque nam.</p>
                      <div className='grid grid-cols-2 items-center'>
                          <h3 className='font-bold text-3xl mt-4 '>$ 59.99</h3>
                          <Button className="py-5 sm:w-30 w-40  hover:scale-103 transition-all text-xl cursor-pointer mt-5" >Order Now</Button>
                      </div>
                  </div>
            </div>
          </div>
    </div>
  )
}

export default SellingCoffee
