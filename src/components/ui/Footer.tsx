export default function Footer() {
  return (
    <footer className="w-full bg-[#0f172a] px-4 py-8 sm:px-6 sm:py-10 lg:p-[46.656px]">
      <div className="max-w-[1100px] w-full mx-auto flex flex-col items-center gap-5 sm:flex-row sm:justify-between sm:gap-4">

        {/* Logo and Portal Name */}
        <div className="flex items-center gap-[10px]">

          <div className="w-8 h-8 rounded-[8px] bg-[#f97316] flex items-center justify-center shrink-0">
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
        <p className="text-[12.48px] font-normal leading-[18.72px] text-white/35 text-center">
          © 2024 NIT Jamshedpur. All rights reserved.
        </p>

      </div>
    </footer>
  );
}

// "use client";
// import { P } from "@/components/ui/Navbar";
// export default function Footer() {
//   return (
//       <footer style={{ background:P.ink, padding:"clamp(32px,4vw,48px) clamp(16px,4vw,52px)" }}>
//         <div style={{ maxWidth:1100, margin:"0 auto", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:16 }}>
//           <div style={{ display:"flex", alignItems:"center", gap:10 }}>
//             <div style={{ width:32, height:32, borderRadius:8, background:P.orange, display:"flex", alignItems:"center", justifyContent:"center" }}>
//               <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
//                 <rect x="3" y="3" width="6" height="6" rx="1.5" fill="white"/>
//                 <rect x="11" y="3" width="6" height="6" rx="1.5" fill="white" opacity="0.6"/>
//                 <rect x="3" y="11" width="6" height="6" rx="1.5" fill="white" opacity="0.6"/>
//                 <rect x="11" y="11" width="6" height="6" rx="1.5" fill="white" opacity="0.3"/>
//               </svg>
//             </div>
//             <span style={{ fontWeight:600, fontSize:"0.9rem", color:"rgba(255,255,255,0.85)" }}>NIT Jamshedpur Hostel Portal</span>
//           </div>
//           <p style={{ fontSize:"0.78rem", color:"rgba(255,255,255,0.35)", margin:0 }}>© 2024 NIT Jamshedpur. All rights reserved.</p>
//         </div>
//       </footer>
//   );
// }
