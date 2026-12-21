"use client";

import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const hostels = ["Hostel F & G Block"];

  return (
    <nav className="fixed top-0 left-0 z-50 w-full h-16 bg-white border-b border-black/[0.08]">
      <div className="max-w-[1200px] h-full mx-auto px-[46px] flex items-center justify-between relative">

        {/* Logo */}
        <div className="flex items-center gap-[10px] shrink-0">
          <div className="w-9 h-9 rounded-[10px] bg-[#f97316] flex items-center justify-center">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 21h18" />
              <path d="M5 21V7l8-4v18" />
              <path d="M19 21V11l-6-4" />
              <path d="M9 9v.01" />
              <path d="M9 12v.01" />
              <path d="M9 15v.01" />
              <path d="M9 18v.01" />
            </svg>
          </div>

          <div className="flex flex-col">
            <span className="text-[14.72px] font-bold leading-[17.66px] tracking-[-0.15px] text-[#0f172a]">
              NIT Jamshedpur
            </span>

            <span className="text-[9.6px] font-normal leading-[14.4px] tracking-[1.15px] uppercase text-[#6b7280]">
              Hostel Portal
            </span>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-[35px]">

          <a
            href="#about"
            className="text-[14px] font-medium leading-[21px] text-[#374151] hover:text-[#f97316] transition-colors"
          >
            About
          </a>

          {/* Hostels Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center gap-1 text-[14px] font-medium leading-[21px] text-[#374151] hover:text-[#f97316] transition-colors"
            >
              Hostels

              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            {isOpen && (
              <div className="absolute top-full left-0 mt-3 min-w-[190px] rounded-lg border border-black/[0.08] bg-white py-2 shadow-lg">
                {hostels.map((hostel) => (
                  <a
                    key={hostel}
                    href="#hostels"
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-2 text-[14px] font-medium text-[#374151] hover:bg-gray-50 hover:text-[#f97316] transition-colors"
                  >
                    {hostel}
                  </a>
                ))}
              </div>
            )}
          </div>

          <a
            href="#contact"
            className="text-[14px] font-medium leading-[21px] text-[#374151] hover:text-[#f97316] transition-colors"
          >
            Contact
          </a>

        </div>
      </div>
    </nav>
  );
}