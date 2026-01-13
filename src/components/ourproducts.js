"use client";
import React, { useEffect, useState } from "react";

const OurProducts = () => {
  const [cardGap, setCardGap] = useState(120);
  const [rotateY, setRotateY] = useState(-30);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const updateLayout = () => {
      const width = window.innerWidth;

      if (width < 640) {
        //  Mobile
        setCardGap(30);
        setRotateY(-20);
        setScale(0.75);
      } else if (width < 1024) {
        //  iPad / Tablet
        setCardGap(20);
        setRotateY(-20);
        setScale(0.85);
      } else {
        //  Desktop
        setCardGap(150);
        setRotateY(-30);
        setScale(1);
      }
    };

    updateLayout();
    window.addEventListener("resize", updateLayout);
    return () => window.removeEventListener("resize", updateLayout);
  }, []);

  const cards = [
    { id: 1, title: "Finance & Operations", image: "images/FnO.svg", zIndex: 200 },
    { id: 2, title: "Supply Chain", image: "images/Supplychain.svg", zIndex: 100 },
    { id: 3, title: "Sales", image: "images/Sales.svg", zIndex: 0 },
    { id: 4, title: "Customer Service", image: "images/Customer-Service.svg", zIndex: -100 },
    { id: 5, title: "Field Service", image: "images/FieldService.svg", zIndex: -200 },
    { id: 6, title: "Human Resource", image: "images/HumanResource.svg", zIndex: -300 },
  ];

  const centerIndex = 2; // "Sales" card center

  return (
    <div className="w-full min-h-screen flex justify-center items-center bg-[#0d0a2c] py-20 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto px-4">
        {/* Header */}
        <div className="mb-8 text-center md:text-left">
          <div className="text-white text-sm uppercase tracking-[0.3em] mb-6 font-light">
            [OUR PRODUCTS]
          </div>
          <div className="flex flex-col md:flex-row items-center md:items-end justify-center md:justify-start space-y-4 md:space-y-0 md:space-x-4 py-6 md:py-10">
            <img
              src="images/Clip-path-group.svg"
              alt="Dynamics"
              className="w-20 sm:w-24"
            />
            <h2 className="text-white text-3xl sm:text-5xl font-semibold">
              Dynamics 365
            </h2>
          </div>
        </div>

        {/* Cards */}
        <div className="relative min-h-[600px] flex items-center justify-center">
          <div
            className="relative"
            style={{
              perspective: "4000px",
              transform: `scale(${scale}) rotateX(-15deg) rotateY(${rotateY}deg)`,
              transformStyle: "preserve-3d",
              transition: "all 0.4s ease",
            }}
          >
            {cards.map((card, index) => {
              const positionOffset = (index - centerIndex) * cardGap;

              return (
                <div
                  key={card.id}
                  className="absolute left-1/2 top-1/2 transition-all duration-700 hover:-translate-y-12 hover:z-50 cursor-pointer w-[220px] sm:w-[150px] md:w-[260px] h-[220px] sm:h-[150px] md:h-[260px]"
                  style={{
                    transform: `translate(-50%, -50%) translate3d(${positionOffset}px, 0, ${card.zIndex}px)`,
                    transformStyle: "preserve-3d",
                    willChange: "transform",
                    zIndex: 6 - Math.abs(index - centerIndex),
                  }}
                >
                  <div className="rounded-2xl border border-inf-secondary bg-[#0f0c3a] shadow-md overflow-hidden hover:shadow-2xl transition-all duration-500">
                    <div className="p-5 flex flex-col items-center ">
                      <div className="flex items-center justify-center flex-1">
                        <img
                          src={card.image}
                          alt={card.title}
                          className="object-contain drop-shadow-2xl"
                        />
                      </div>
                      <div className="w-full text-end pt-3">
                        <h5 className="text-sm sm:text-base text-white gradient-about">
                          {card.title}
                        </h5>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurProducts;
