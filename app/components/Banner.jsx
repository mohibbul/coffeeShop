"use client" 

import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// import './styles.css';

// import required modules
import {Autoplay, Navigation, Pagination } from 'swiper/modules';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/24/solid";
const Banner = () => {
  return (
    <div className='bg-[#F3F4F6]'>
        <div className=" mx-auto max-w-7xl  ">
         <Swiper
        spaceBetween={30}
          centeredSlides={true}
          loop={true} 
        autoplay={{
          delay: 6000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        
          // navigation={true}
          navigation={{
      prevEl: ".prev-btn",
      nextEl: ".next-btn",
    }}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
          <SwiperSlide>
            <div className=" md:py-10 ">
              <div className="grid grid-cols-1 md:grid-cols-2 relative">
                  <ArrowLeftIcon className="w-8 h-8 cursor-pointer text-black prev-btn absolute left-0 top-1/2 -translate-y-1/2 z-99" />
                  <ArrowRightIcon className="w-8 h-8 cursor-pointer text-black next-btn absolute right-0 top-1/2 -translate-y-1/2 z-10" />
                <div className='order-2 md:order-1'>
                  <div className='relative'>
                    <h1 className='text-7xl font-extrabold py-4 tracking-wide'>Alowishus <br /> Deliciious <br /> Coffee</h1>
                    <Image className='absolute top-38 right-60 hidden lg:block'  src="/cafe.png" alt='' width={100} height={100} />
                  </div>
                  <p className='text-lg font-medium py-5'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis dolores quidem, saepe quae architecto repellendus eos harum natus repellat aliquam?</p>
                  <div className='flex py-6 gap-4'>
                    <Button className='hover:scale-105 transition-all p-7 rounded-md cursor-pointer shadow-lg text-lg ml-2 tracking-wide font-normal'>Download App</Button>
                    <Button className='hover:scale-105 transition-all p-7 rounded-md cursor-pointer shadow-lg text-lg ml-2 tracking-wide font-normal' variant="outline">Shop Coffee</Button>
                  </div>
                </div>
                <div className='relative order-1 md:order-2'>
                  <Image src="/hero1.png" alt='' width={500} height={500} />
                  <Image className='absolute top-5 right-30'  src="/cafe.png" alt='' width={100} height={100} />
                </div>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className=" md:py-10 ">
              <div className="grid grid-cols-1 md:grid-cols-2 relative">
                  <ArrowLeftIcon className="w-8 h-8 cursor-pointer text-black prev-btn absolute left-0 top-1/2 -translate-y-1/2 z-99" />
                  <ArrowRightIcon className="w-8 h-8 cursor-pointer text-black next-btn absolute right-0 top-1/2 -translate-y-1/2 z-10" />
                <div className='order-2 md:order-1'>
                  <div className='relative'>
                    <h1 className='text-7xl font-extrabold py-4 tracking-wide'>Alowishus <br /> Deliciious <br /> Coffee</h1>
                    <Image className='absolute top-38 right-60 hidden lg:block'  src="/cafe.png" alt='' width={100} height={100} />
                  </div>
                  <p className='text-lg font-medium py-8'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis dolores quidem, saepe quae architecto repellendus eos harum natus repellat aliquam?</p>
                  <div className='flex py-6 gap-4'>
                    <Button className='hover:scale-105 transition-all p-7 rounded-md cursor-pointer shadow-lg text-lg ml-2 tracking-wide font-normal'>Download App</Button>
                    <Button className='hover:scale-105 transition-all p-7 rounded-md cursor-pointer shadow-lg text-lg ml-2 tracking-wide font-normal' variant="outline">Shop Coffee</Button>
                  </div>
                </div>
                <div className='relative order-1 md:order-2'>
                  <Image src="/hero2.png" alt='' width={500} height={500} />
                  <Image className='absolute top-5 right-30'  src="/cafe.png" alt='' width={100} height={100} />
                </div>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className=" md:py-10 ">
              <div className="grid grid-cols-1 md:grid-cols-2 relative">
                  <ArrowLeftIcon className="w-8 h-8 cursor-pointer text-black prev-btn absolute left-0 top-1/2 -translate-y-1/2 z-99" />
                  <ArrowRightIcon className="w-8 h-8 cursor-pointer text-black next-btn absolute right-0 top-1/2 -translate-y-1/2 z-10" />
                <div className='order-2 md:order-1'>
                  <div className='relative'>
                    <h1 className='text-7xl font-extrabold py-4 tracking-wide'>Alowishus <br /> Deliciious <br /> Coffee</h1>
                    <Image className='absolute top-38 right-60 hidden lg:block'  src="/cafe.png" alt='' width={100} height={100} />
                  </div>
                  <p className='text-lg font-medium py-5'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis dolores quidem, saepe quae architecto repellendus eos harum natus repellat aliquam?</p>
                  <div className='flex py-6 gap-4'>
                    <Button className='hover:scale-105 transition-all p-7 rounded-md cursor-pointer shadow-lg text-lg ml-2 tracking-wide font-normal'>Download App</Button>
                    <Button className='hover:scale-105 transition-all p-7 rounded-md cursor-pointer shadow-lg text-lg ml-2 tracking-wide font-normal' variant="outline">Shop Coffee</Button>
                  </div>
                </div>
                <div className='relative order-1 md:order-2'>
                  <Image src="/hero1.png" alt='' width={500} height={500} />
                  <Image className='absolute top-5 right-30'  src="/cafe.png" alt='' width={100} height={100} />
                </div>
              </div>
            </div>
          </SwiperSlide>
      </Swiper>
      </div>
    </div>
  )
}

export default Banner
