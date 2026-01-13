"use client";
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

import { PlayCircle, ArrowUpRight, CirclePlay } from "lucide-react";

// Simple Button
const Button = ({ children, className }) => (
  <button className={className}>{children}</button>
);

// ScrollStack container
const ScrollStack = ({ children }) => {
  return <div className="relative ">{children}</div>;
};

// Each ScrollStack Item (animated)
const ScrollStackItem = ({ children, index, total }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Scale + Y transform (for stacking)
  const scale = useTransform(scrollYProgress, [0, 1], [1 +index * 0.08, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [index * +70, 0]);

  return (
    <motion.div
      ref={ref}
      className="sticky top-0 flex items-center justify-center h-screen"
      style={{
        scale,
        y,
        zIndex: total + index,
        transformOrigin: "center center",
      }}
    >
      {children}
    </motion.div>
  );
};

export default function OurWork() {
  const projects = [
    {
      id: "01",
      title: "Time Sheet App",
      description:
        "Track work hours effortlessly, manage project billing accurately, and streamline payroll with an intuitive, all-in-one timesheet app.",
      image: "images/time-sheet.svg",
      tags: ["Startup", "Corporate"],
    },
    {
      id: "02",
      title: "Inventory Management System",
      description:
        "Optimize stock levels, automate reordering, and gain real-time visibility into your inventory with our comprehensive management solution.",
      image: "images/inventory-m-system.svg",
      tags: ["Enterprise", "Retail"],
    },
    {
      id: "03",
      title: "I Want This - App",
      description:
        "Discover and save products you love, create wishlists, and share your favorite finds with friends in this social shopping experience.",
      image: "images/i-want-this.svg",
      tags: ["E-commerce", "Social"],
    },
  ];

  return (
    <div className="bg-[#0d0a2c] w-full flex items-center justify-center">
      <div className="max-w-[1120px] w-full">
        {/* Header */}
        <div className="pt-16 md:pt-24">
          <h2 className="text-center text-4xl md:text-5xl lg:text-5xl font-bold text-white">
            See Our Work in Action
          </h2>
        </div>

        {/* ScrollStack Section */}
        <ScrollStack>
          {projects.map((project, index) => (
            <ScrollStackItem
              key={project.id}
              index={index}
              total={projects.length}
            >
              <div
                className="card-bg grid sm:grid-cols-2 md:grid-cols-2 gap-8 shadow-2xl mx-4 px-6 pt-8 md:px-8 md:p-10 rounded-3xl w-full bg-[#18144a]"
              >
                {/* Left Content */}
                <div className="flex flex-col justify-between">
                  <div className="flex items-start py-4">
                    <span className="text-lg text-gray-500 font-mono">
                      [{project.id}]
                    </span>
                    <h2 className="px-4 text-2xl md:text-3xl lg:text-4xl text-white font-bold leading-tight">
                      {project.title}
                    </h2>
                  </div>

                  <div className="flex flex-col gap-6 py-4">
                    <p className="text-base md:text-lg text-gray-400 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex gap-3 flex-wrap">
                      {project.tags.map((tag) => (
                        <Button
                          key={tag}
                          className="px-6 py-2 bg-transparent border border-gray-600 rounded-full text-gray-400 hover:text-white hover:border-white transition-all duration-300 cursor-pointer"
                        >
                          {tag}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Image */}
                <div className="flex items-center justify-center md:justify-end">
                  <div className="w-full max-w-[500px] aspect-video rounded-2xl flex items-center justify-center">
                    <img src={project.image} alt={project.title} />
                  </div>
                </div>
              </div>
              
            </ScrollStackItem>
          ))}
          
        </ScrollStack>
          <div className="flex items-center justify-center">
            <div className="flex items-center justify-center rounded-full text-base btn-primary">
              <Button  className='flex items-center justify-center max-w-[550px]'>More Works <ArrowUpRight className='!h-5 !w-5' /></Button>
            </div> 
          </div>  
        <div className="h-32"></div>
       
      </div>
      
    </div>
  );
}
