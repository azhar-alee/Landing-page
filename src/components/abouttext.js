import React from 'react'

export default function AboutText() {
  return (
    <div className="bg-[#0d0a2c] min-h-screen flex items-center justify-center relative">
      <div className="max-w-6xl w-full h-[600px] relative">
        
        {/* Block 1 - top left */}
        <div className="absolute top-10 left-35 w-[260px] ">
          <div className='block-text'>
                <p className="text-white text-center text-lg md:text-xl font-semibold leading-snug">
                    You need AI, but don’t know where to start
                </p>
          </div>
        </div>

        {/* Block 2 - top right */}
        <div className="absolute top-30 right-20 w-[260px] ">
          <div className='block-text'>
             <p className="text-white text-center text-lg md:text-xl font-semibold leading-snug">
                Scaling is hard without automation
            </p>
          </div>
        </div>

        {/* Block 3 - bottom left */}
        <div className="absolute bottom-40 left-35 w-[260px] ">
          <div className='block-text'>
                <p className="text-white text-center text-lg md:text-xl font-semibold leading-snug">
                    High operational costs reduce profits
                </p>
          </div>
        </div>

        {/* Block 4 - bottom right */}
        <div className="absolute bottom-10 right-32 w-[260px] ">
          <div className='block-text'>
              <p className="text-white text-center text-lg md:text-xl font-semibold leading-snug">
                    Repetitive tasks slow you down
                </p>
          </div>
        </div>

      </div>
    </div>
  )
}
