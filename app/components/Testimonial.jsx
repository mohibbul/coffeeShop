import { StarIcon } from '@heroicons/react/24/solid'
import Image from 'next/image'
import React from 'react'

const Testimonial = () => {
  return (
    <>
          <h2 className='font-bold text-5xl text-center'>Client Testimonial</h2>
          <p className='text-center py-4 sm:w-1/3 text-lg mx-auto'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus optio quisquam dicta maxime, perferendis veniam!</p>
          <div className="container mx-auto">
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-20 py-20">
                  <div className="shadow cursor-pointer hover:scale-105 transition-all">
                      <div className="bg-[#E5E7EB] flex justify-center w-full">
                          <Image src="/girl1.png" width={250} height={250} />
                      </div>
                      <div className='p-7'>
                          <div className='flex py-5'>
                          <h4 className='text-xl font-black'>Ayesha Ahmed</h4>
                          <div className='flex ps-7'>
                              <StarIcon width={15} className='text-yellow-400 '></StarIcon>
                              <StarIcon width={15} className='text-yellow-400 '></StarIcon>
                              <StarIcon width={15} className='text-yellow-400 '></StarIcon>
                              <StarIcon width={15} className='text-yellow-400 '></StarIcon>
                              <StarIcon width={15} className='text-yellow-400 '></StarIcon>

                          </div>
                      </div>
                      <p className='text-base '>Lorem ipsum dolor sit amet, consectetur adipisicing elit. A perferendis aliquam numquam inventore itaque ipsa qui, quo dolorum assumenda cumque at eius.</p>
                      </div>
                  </div>
                  <div className="shadow cursor-pointer hover:scale-105 transition-all">
                      <div className="bg-[#E5E7EB] flex justify-center w-full">
                          <Image src="/girl2.png" width={270} height={280} />
                      </div>
                      <div className='p-7'>
                          <div className='flex py-5'>
                          <h4 className='text-xl font-black'>Liba Jadoon</h4>
                          <div className='flex ps-7'>
                              <StarIcon width={15} className='text-yellow-400 '></StarIcon>
                              <StarIcon width={15} className='text-yellow-400 '></StarIcon>
                              <StarIcon width={15} className='text-yellow-400 '></StarIcon>
                              <StarIcon width={15} className='text-yellow-400 '></StarIcon>
                              <StarIcon width={15} className='text-yellow-400 '></StarIcon>

                          </div>
                      </div>
                      <p className='text-base '>Lorem ipsum dolor sit amet, consectetur adipisicing elit. A perferendis aliquam numquam inventore itaque ipsa qui, quo dolorum assumenda cumque at eius.</p>
                      </div>
                  </div>
                   <div className="shadow cursor-pointer hover:scale-105 transition-all">
                      <div className="bg-[#E5E7EB] flex justify-center w-full">
                          <Image src="/man.png" width={300} height={300} />
                      </div>
                      <div className='p-7'>
                          <div className='flex py-5'>
                          <h4 className='text-xl font-black'>Ahmed Ali</h4>
                          <div className='flex ps-7'>
                              <StarIcon width={15} className='text-yellow-400 '></StarIcon>
                              <StarIcon width={15} className='text-yellow-400 '></StarIcon>
                              <StarIcon width={15} className='text-yellow-400 '></StarIcon>
                              <StarIcon width={15} className='text-yellow-400 '></StarIcon>
                              <StarIcon width={15} className='text-yellow-400 '></StarIcon>

                          </div>
                      </div>
                      <p className='text-base '>Lorem ipsum dolor sit amet, consectetur adipisicing elit. A perferendis aliquam numquam inventore itaque ipsa qui, quo dolorum assumenda cumque at eius.</p>
                      </div>
                  </div>
              </div>
          </div>
    </>
  )
}

export default Testimonial
