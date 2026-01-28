import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#0d0a2c] text-gray-300">
      {/* Top Section - Contact Info */}
      <div className="border-b border-gray-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
           {/* <h2 className="text-white text-9xl font-bold">inferfi</h2> */}
        {/* SVG Image Container */}
        <div className="relative w-full flex items-center justify-center px-4">
          <div className="h-48 md:h-64 lg:h-72 w-full max-w-7xl relative">
            {/* SVG with color overlay effect */}
            <img 
              src="/images/inferifi-footer.svg" 
              alt="InferFi Logo" 
              className="h-full w-full object-contain mb-4 transition-all duration-500 group-hover:opacity-0" 
            />
            
            {/* Colored SVG overlay (appears on hover) */}
            {/* <img 
              src="/images/inferifi-footer.svg" 
              alt="InferFi Logo" 
              className="h-full w-full object-contain mb-4 absolute inset-0 opacity-0 transition-all duration-500 group-hover:opacity-100"
              style={{
                filter: 'invert(48%) sepia(79%) saturate(2476%) hue-rotate(220deg) brightness(100%) contrast(119%)'
              }}
            /> */}
          </div>
        </div>


          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
           
            {/* Call Us */}
            <div className="flex items-center gap-3">
              <span className="text-indigo-400 text-sm font-medium uppercase tracking-wider">
                [ CALL US ]
              </span>
              <a href="tel:+1234567890" className="text-white text-lg font-medium hover:text-indigo-400 transition-colors">
                +1234 567 89
              </a>
            </div>
            
            {/* Mail Us */}
            <div className="flex items-center gap-3">
              <span className="text-indigo-400 text-sm font-medium uppercase tracking-wider">
                [ MAIL US ]
              </span>
              <a href="mailto:info@inferfi.com" className="text-white text-lg font-medium hover:text-indigo-400 transition-colors">
                info@inferfi.com
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
          
          {/* Services Column */}
          <div>
            <h3 className="text-indigo-400 text-sm font-semibold uppercase tracking-wider mb-6">
              [ SERVICES ]
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                  ERP & CRM Implementation
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                  ERP Migration & Upgrade
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Support & Maintenance
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Resource Augmentation
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Web & Mobile App Development
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                  AI & Machine Learning
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Data Analytics
                </a>
              </li>
            </ul>
          </div>

          {/* Dynamics 365 Column */}
          <div>
            <h3 className="text-indigo-400 text-sm font-semibold uppercase tracking-wider mb-6">
              [ DYNAMICS 365 ]
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Fin-ops
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Supply Chain
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Sales
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Customer Service
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Field Service
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Human Resource
                </a>
              </li>
            </ul>
          </div>

          {/* Products Column */}
          <div>
            <h3 className="text-indigo-400 text-sm font-semibold uppercase tracking-wider mb-6">
              [ PRODUCTS ]
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Power Platform
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Azure
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Business Central
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Copilot
                </a>
              </li>
            </ul>
          </div>

          {/* Navigation Column */}
          <div>
            <h3 className="text-indigo-400 text-sm font-semibold uppercase tracking-wider mb-6">
              [ NAVIGATION ]
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          {/* Follow Us Column */}
          <div>
            <h3 className="text-indigo-400 text-sm font-semibold uppercase tracking-wider mb-6">
              [ FOLLOW US ]
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-gray-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm text-center sm:text-left">
              © 2025 Your Company. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <a href="#" className="text-gray-500 hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-500 hover:text-white transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-gray-500 hover:text-white transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}