import React from 'react'
import { Card, CardTitle, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from './ui/button';
import { PlayCircle, ArrowUpRight, CirclePlay } from "lucide-react";

export default function OurServices() {
  

  return (
    <div className="bg-[#0d0a2c] min-h-screen py-12 px-6">
      <div className="max-w-[1120px] w-full mx-auto">
        {/* Flex row on desktop, column on mobile */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 pb-10">
          
          {/* Left small heading */}
          <div className="text-white text-sm font-medium uppercase tracking-widest lg:basis-1/4">
            [ Our Solutions ]
          </div>

          {/* Middle big heading */}
          <div className="services text-4xl md:text-5xl lg:text-5xl font-bold  lg:basis-2/4">
            Our Services
          </div>

          {/* Right description */}
          <div className="text-gray-300 text-base md:text-lg leading-relaxed lg:basis-2/5">
            Our AI-driven automation eliminates busywork, streamlines your
            operations, and helps your business grow, without extra effort.
          </div>

        </div>
        
        <div className='grid  md:grid-cols-1 lg:grid-cols-3 gap-5 py-5'>
          <div className=''>
           <Card className="card-bg gap-3 border-1 border-inf-secondary text-white shadow-lg rounded-2xl overflow-hidden py-0 pb-6">
              <img src='images/erp-andcrm.png' 
              alt='Ai chatbots' 
              className='w-full h-full object-cover'/> 
           
            <CardHeader className='gap-0 pb-1.5'>
              <CardTitle className="text-xl md:text-2xl lg:text-3xl">ERP & CRM <br></br>Implementation</CardTitle>
            </CardHeader>
            <CardContent>
              <Button size='lg' className='rounded-full text-base bg-[#B13BFF] hover:bg-[#B13BFF]'>Learn more <ArrowUpRight className='!h-5 !w-5' /></Button>
            </CardContent>
             </Card>
          </div>
          <div className=''>
           <Card className="card-bg gap-3  text-white border-1 border-inf-secondary  rounded-2xl overflow-hidden py-0 pb-6">
              <img src='images/crp-migration.png' 
              alt='Ai chatbots' 
              className='w-full h-full object-cover'/> 
           
            <CardHeader className='gap-0 pb-1.5'>
              <CardTitle className="text-xl md:text-2xl lg:text-3xl">ERP Migration & <br></br> Update</CardTitle>
            </CardHeader>
            <CardContent>
              <Button size='lg' className='rounded-full text-base bg-[#B13BFF] hover:bg-[#B13BFF] '>Learn more <ArrowUpRight className='!h-5 !w-5' /></Button>
            </CardContent>
             </Card>
          </div>
          <div className=''>
           <Card className="card-bg gap-3  text-white border-1 border-inf-secondary shadow-lg rounded-2xl overflow-hidden py-0 pb-6">
              <img src='images/support-maintenance.png' 
              alt='Ai chatbots' 
              className='w-full h-full object-cover'/> 
           
            <CardHeader className='gap-0 pb-1.5'>
              <CardTitle className="text-xl md:text-2xl lg:text-3xl">Support & <br></br> Maintenance </CardTitle>
            </CardHeader>
            <CardContent>
              <Button size='lg' className='rounded-full text-base bg-[#B13BFF] hover:bg-[#B13BFF]'>Learn more <ArrowUpRight className='!h-5 !w-5' /></Button>
            </CardContent>
             </Card>
          </div>
          <div className=''>
           <Card className="card-bg gap-3  text-white border-1 border-inf-secondary shadow-lg rounded-2xl overflow-hidden py-0 pb-6">
              <img src='images/crp-migration.png' 
              alt='Ai chatbots' 
              className='w-full h-full object-cover'/> 
           
            <CardHeader className='gap-0 pb-1.5'>
              <CardTitle className="text-xl md:text-2xl lg:text-3xl">Resource <br></br>Augmentation</CardTitle>
            </CardHeader>
            <CardContent>
              <Button size='lg' className='rounded-full text-base bg-[#B13BFF] hover:bg-[#B13BFF]'>Learn more <ArrowUpRight className='!h-5 !w-5' /></Button>
            </CardContent>
             </Card>
          </div>
          <div className=''>
            <Card className="card-bg gap-3  text-white border-1 border-inf-secondary shadow-lg rounded-2xl overflow-hidden py-0 pb-6">
              <img src='images/crp-migration.png' 
              alt='Ai chatbots' 
              className='w-full h-full object-cover'/> 
           
            <CardHeader className='gap-0 pb-1.5'>
              <CardTitle className="text-xl md:text-2xl lg:text-3xl">Web & Mobile App<br></br> Development</CardTitle>
            </CardHeader>
            <CardContent>
              <Button size='lg' className='rounded-full text-base bg-[#B13BFF] hover:bg-[#B13BFF] '>Learn more <ArrowUpRight className='!h-5 !w-5' /></Button>
            </CardContent>
             </Card>
          </div>
          <div className=''>
            <Card className="card-bg gap-3 text-white border-1 border-inf-secondary shadow-lg rounded-2xl overflow-hidden py-0 pb-6">
              <img src='images/crp-migration.png' 
              alt='Ai chatbots' 
              className='w-full h-full object-cover'/> 
           
            <CardHeader className='gap-0 pb-1.5'>
              <CardTitle className="text-xl md:text-2xl lg:text-3xl">AI & Machine<br></br> Learning </CardTitle>
            </CardHeader>
            <CardContent className=''>
              <Button size='lg' className='rounded-full text-base bg-[#B13BFF] hover:bg-[#B13BFF]'>Learn more <ArrowUpRight className='!h-5 !w-5' /></Button>
            </CardContent>
             </Card>
          </div>
          
        </div>
        <div className='grid sm:grid-cols-1 md:grid-cols-2 gap-5'>
          <div className='h-90'>
            <Card className="card-bg gap-3 text-white border-1 border-inf-secondary shadow-lg rounded-2xl overflow-hidden py-0 pb-6">
              <img src='images/custom-inferifis.png' 
              alt='Ai chatbots' 
              className='w-full h-full object-cover'/> 
           
            <CardHeader className='gap-0 pb-1.5'>
              <CardTitle className="text-xl md:text-2xl lg:text-3xl">Data  <br></br> Analytics</CardTitle>
            </CardHeader>
            <CardContent className=''>
              <Button size='lg' className='rounded-full text-base bg-[#B13BFF] hover:bg-[#B13BFF]'>Learn more <ArrowUpRight className='!h-5 !w-5' /></Button>
            </CardContent>
             </Card>
          </div>
          <div className=''>
            <Card className="card-bg gap-3  text-white border-1 border-inf-secondary shadow-lg rounded-2xl overflow-hidden py-0 pb-6">
              <img src='images/custom-inferifi.png' 
              alt='Ai chatbots' 
              className='w-full h-full object-cover'/> 
           
            <CardHeader className='gap-0 pb-10'>
              <CardTitle className="text-xl md:text-2xl lg:text-3xl">Salesforces </CardTitle>
            </CardHeader>
            <CardContent className=''>
              <Button size='lg' className='rounded-full text-base bg-[#B13BFF] hover:bg-[#B13BFF]'>Learn more <ArrowUpRight className='!h-5 !w-5' /></Button>
            </CardContent>
             </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
