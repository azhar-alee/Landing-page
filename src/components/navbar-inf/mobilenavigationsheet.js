'use client'
import React from 'react'
import { Button } from "@/components/ui/button";
import {
  Sheet, 
  SheetContent, 
  SheetTrigger,
  SheetHeader,
  SheetTitle,
  SheetDescription
} from "@/components/ui/sheet"
import { Menu } from "lucide-react";
import MainNavigationMenu from "./mainnavigationmenu";

export const MobileNavigationSheet = () => {
  return (
    <Sheet className="">
      <SheetTrigger asChild className="">
        <Button  className=' btn-primary rounded-full'>
          <Menu />
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full h-full bg-[#0d0a2c] opacity-[.67] px-4 py-4 ">
        <SheetHeader>
          <SheetTitle className='text-white'>Menu</SheetTitle>
          <SheetDescription></SheetDescription>
        </SheetHeader>
        <div className="mt-6 md:py-8">
          <MainNavigationMenu orientation="vertical" className="mt-12 md:py-4" />
          
          {/* Mobile buttons */}
          {/* <div className="flex flex-col gap-2 mt-8">
            <Button variant="outline" className="w-full">Contact Us</Button>
            <Button className="w-full bg-gray-900 text-white">Get Started</Button>
          </div> */}
        </div>
      </SheetContent>
    </Sheet>
  )
}

export default MobileNavigationSheet