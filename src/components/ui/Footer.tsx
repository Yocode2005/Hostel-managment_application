export default function Footer() {
  return (
    <footer className="w-full bg-[#0f172a] p-[46.656px]">
      <div className="max-w-[1100px] w-full mx-auto flex items-center justify-between">

        {/* Logo and Portal Name */}
        <div className="flex items-center gap-[10px]">

          <div className="w-8 h-8 rounded-[8px] bg-[#f97316] flex items-center justify-center">
            <svg
              width="18"
              height="18"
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

          <p className="text-[14.4px] font-semibold leading-[21.6px] text-white/85 whitespace-nowrap">
            NIT Jamshedpur Hostel Portal
          </p>

        </div>

        {/* Copyright */}
        <p className="text-[12.48px] font-normal leading-[18.72px] text-white/35 whitespace-nowrap">
          © 2024 NIT Jamshedpur. All rights reserved.
        </p>

      </div>
    </footer>
  );
}