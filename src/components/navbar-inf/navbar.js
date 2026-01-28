import React from 'react'
import Link from 'next/link'
import { Button } from "@/components/ui/button";
import MainNavigationMenu from "./mainnavigationmenu";
import MobileNavigationSheet from "./mobilenavigationsheet";

const Navbar = () => {
  return (
    <div className='bg-transparent min-h-[90px] h-24 flex items-center z-[100] fixed top-0 left-0 w-full'>
      <div className='flex items-center justify-between max-w-[1120px] mx-auto w-full px-4 sm:px-6 z-2'>
        {/* Logo */}
        <div className='py-4'>
          {/* Logo */}
          <Link href="/"><img src="/images/inferifi-logo.svg" alt="inferifi logo" width="120" height="auto"></img></Link>
        </div>
        
        {/* Desktop menu */}
        <div className=''>
          <MainNavigationMenu className="hidden lg:block" />
        </div>
        {/* Buttons */}
        <div className="hidden lg:flex items-center gap-2">
          <Button size='lg' className='px-6 py-5 font-bold btn-primary rounded-4xl'>
              Contact Us
          </Button>  
        </div>
        
        {/* Mobile Menu */}
        <div className="lg:hidden">
          <MobileNavigationSheet />
        </div>
      </div>
    </div>
  )
}

export default Navbar