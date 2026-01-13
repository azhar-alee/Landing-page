'use client'
import React from 'react'
import ShaderBackground from "@/components/shader-background";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from 'next/link';
import { PlayCircle, ArrowUpRight, CirclePlay } from "lucide-react";
export default function HomeHeroSection() {
  return (
    <div className='relative overflow-hidden min-h-[calc(100vh-90px)] flex items-center justify-center '>
      <div className="">
        <ShaderBackground />
      </div>
      {/* Main Container */}
      <div className='w-full max-w-[1120px] mx-auto px-4 sm:px-6 md:px-8 py-10 sm:py-12 relative z-10'>
        
        {/* Content Section */}
        <div className='w-full max-w-full sm:max-w-[600px] md:max-w-[700px] lg:max-w-[800px]'>
          
          {/* Heading */}
          <h1 className='mt-4 sm:mt-6 text-[32px] sm:text-[38px] md:text-[44px] lg:text-[56px] xl:text-[70px] font-bold leading-tight'>
            <span className='bg-gradient-to-t from-[#898989] 0% to-white 83% bg-clip-text text-transparent'>
              Turning Business into
            </span>{' '}
            <span className='gradient-machine bg-clip-text text-transparent'>
              AI-Powered Machine.
            </span>
          </h1>
          
          {/* Description */}
          <p className='mt-5 sm:mt-6 text-[15px] sm:text-[16px] md:text-[17px] lg:text-[18px] max-w-full sm:max-w-[450px] text-white leading-relaxed'>
            <span className="text-[#898999] px-6">
              A result-focused design partner to help you{' '}
            </span>
            <span className="text-white">automate workflows, optimize operations,</span>
            <span className="text-[#898999]"> and scale faster </span>
            <span className="text-white">with AI solutions</span>
          </p>
          
          {/* Buttons */}
          <div className='flex flex-col mt-10 gap-6'>
            <Button  className='rounded-full text-base  w-2xs h-14 btn-primary'>Get a Free Strategy Session </Button>
            {/* <Button  variantion="outline" className='rounded-full text-base w-2xs h-14 btn-primary'> Get a Free Strategy Session</Button> */}
          </div>
        </div>
      </div>
      
      {/* Mobile Video - Center Bottom */}
      {/* <div className="block md:hidden w-full px-4 pb-8">
        <div className="w-full max-w-[300px] sm:max-w-[350px] mx-auto">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-auto object-contain"
          >
            <source src="/video/logo-animation.mp4" type="video/mp4" />
          </video>
        </div>
      </div> */}
      
      {/* Desktop Video - Right Side */}
     {/* <div
          className="
                absolute
                top-0
                left-1/2
                -translate-x-1/2
                md:left-auto
                md:right-[50px]
                lg:right-0
                md:translate-x-0
                w-[250px]
                sm:w-[320px]
                md:w-[420px]
                lg:w-[520px]
                xl:w-[650px]
                2xl:w-[900px]
                z-0
                opacity-95
                pointer-events-none
              "
            >
          <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-auto object-contain"
      >
          <source src="/video/logo-animation.mp4" type="video/mp4" />
        </video>
        
        


      </div> */}

    </div>
  )
}


