'use client'
import React from 'react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { PlusIcon } from "lucide-react";
import { useState } from "react";


export default function FaqsSections() {
  
return (
    <div className='min-h-screen flex items-center justify-center py-6 px-12'>
        <div className='max-w-screen-lg w-full  '>
            <h2 className='text-4xl md:text-5xl !loading[1.5]  font-boldtracking-tight'>Frequently Asked Questions</h2>
        </div>
        <div className='flex grid md:grid-cols-2  gap-x-10'>
            
           

        </div>

    </div>
  )
} 
  

