"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function AboutUs() {
  useEffect(() => {
    // gsap.registerPlugin(ScrollTrigger);

    // let tl = gsap.timeline({
    //   scrollTrigger: {
    //     trigger: "#about-section",
    //     start: "top top ",   // jab section viewport ke 80% pe aaye
    //     end: "+=300%", // jab section almost khatam ho
    //     pin: ".main-heading", //
    //     scrub: true,
    //     markers: true,
    //   },
    // });

    // Sequential blocks
    // tl.fromTo("#text-block-1", { y: 690, opacity: 0 }, { y: -700, opacity: 0.5, duration: 1 }, { y: -710, opacity: 0, duration: 1 })
    //   .fromTo("#text-block-2", { y: 650, opacity: 0 }, { y: -705, opacity: 1, duration: 1 })
    //   .fromTo("#text-block-3", { y: 700, opacity: 0 }, { y: -710, opacity: 1, duration: 1 })
    //   .fromTo("#text-block-4", { y: 705, opacity: 0 }, { y: -715, opacity: 1, duration: 1 });
      

  }, []);

  return (
    <div id="about-section" className="bg-[#0d0a2c] min-h-screen flex items-center justify-center px-4 text-center">
      <div className="max-w-[1120px]">
        <h2 className="gradient-about text-4xl main-heading sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-semibold">
          Is This You?
        </h2>

        {/* Text Blocks */}
        {/* <div className="space-y-32 text-2xl flow-root mt-20 ">
          <p id="text-block-1" className=" text-white text-left">[Text Block One (Appear First)]</p>
          <p id="text-block-2" className=" text-white text-right">[Text Block Two (Appear Second)]</p>
          <p id="text-block-3" className=" text-white text-left">[Text Block Three (Appear Third)]</p>
          <p id="text-block-4" className=" text-white text-right">[Text Block Four (Appear Last)]</p>
        </div> */}
        
      </div>
    </div>
  );
}