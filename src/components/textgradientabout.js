import React from 'react'
import { TextGradientScroll } from './ui/text-gradient-scroll'
export default function TextGradientAbout() {
  return (
    <div className="min-h-[200vh] w-full bg-[#0d0a2c] text-white relative overflow-hidden">
      <div className="inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-full max-w-5xl mx-auto p-4 items-center">
          <div className="flex p-4 text-2xl pt-14 w-[700px] mx-auto h-[500px]  bflex flex-col items-start justify-end pointer-events-auto">
            <TextGradientScroll text="The text gradient scroll component is designed to enhance user interaction by providing a visually dynamic effect as the user scrolls through the text." />
          </div>
        </div>
      </div>

      <div className="h-[200vh]" aria-hidden="true" />
    </div>
  )
}
