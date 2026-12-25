"use client";

import { useState } from "react";
import Link from "next/link";
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const hostels = ["Hostel F & G Block"];

  return (
    <nav className="fixed top-0 left-0 z-50 w-full h-16 bg-white border-b border-black/[0.08]">
      <div className="max-w-[1200px] h-full mx-auto px-4 sm:px-6 lg:px-[46px] flex items-center justify-between relative">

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

        {/* Desktop Navigation */}
        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-6 lg:gap-[35px]">

          <Link
            href="/about"
            className="text-[14px] font-medium leading-[21px] text-[#374151] hover:text-[#f97316] transition-colors"
          >
            About
          </Link>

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
                  <Link
                    key={hostel}
                    href="/hostels"
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-2 text-[14px] font-medium text-[#374151] hover:bg-gray-50 hover:text-[#f97316] transition-colors"
                  >
                    {hostel}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/contact"
            className="text-[14px] font-medium leading-[21px] text-[#374151] hover:text-[#f97316] transition-colors"
          >
            Contact
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenu}
          className="md:hidden flex items-center justify-center w-9 h-9 text-[#0f172a]"
        >
          {mobileMenu ? (
            <svg
              width="23"
              height="23"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="m18 6-12 12M6 6l12 12" />
            </svg>
          ) : (
            <svg
              width="23"
              height="23"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenu && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-white border-b border-black/[0.08] shadow-md px-5 py-4 flex flex-col gap-4">

          <Link
            href="/about"
            onClick={() => setMobileMenu(false)}
            className="text-[14px] font-medium text-[#374151] hover:text-[#f97316]"
          >
            About
          </Link>

          {/* Mobile Hostels Dropdown */}
          <div>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center justify-between w-full text-[14px] font-medium text-[#374151] hover:text-[#f97316]"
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
              <div className="mt-3 ml-3 flex flex-col gap-3">
                {hostels.map((hostel) => (
                  <Link
                    key={hostel}
                    href="/hostels"
                    onClick={() => {
                      setIsOpen(false);
                      setMobileMenu(false);
                    }}
                    className="text-[13px] text-[#6b7280] hover:text-[#f97316]"
                  >
                    {hostel}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/contact"
            onClick={() => setMobileMenu(false)}
            className="text-[14px] font-medium text-[#374151] hover:text-[#f97316]"
          >
            Contact
          </Link>
        </div>
      )}
    </nav>
  );
}

// "use client";
// import { useState } from "react";

// export const P = {
//   bg:        "#ffffff",
//   surface:   "#f9fafb",
//   orange:    "#f97316",
//   orangeHov: "#ea6c0a",
//   orangeLight:"rgba(249,115,22,0.10)",
//   orangeBorder:"rgba(249,115,22,0.30)",
//   ink:       "#0f172a",
//   body:      "#374151",
//   muted:     "#6b7280",
//   border:    "rgba(0,0,0,0.08)",
//   borderMid: "rgba(0,0,0,0.12)",
//   inputBg:   "#f9fafb",
//   inputFocus:"rgba(249,115,22,0.40)",
//   error:     "#ef4444",
//   white:     "#ffffff",
// };

// export type Page = "home" | "about" | "contact" | "dashboard" | { hostel: string };

// const HOSTELS = ["E","F","G","H","I","J","K","L"].map(block => ({ block, name:`Hostel ${block} Block` }));

// export function Logo({ onClick }: { onClick?:()=>void }) {
//   return (
//     <div onClick={onClick} style={{ display:"flex", alignItems:"center", gap:10, cursor: onClick?"pointer":"default", flexShrink:0 }}>
//       <div style={{ width:36, height:36, borderRadius:10, background: P.orange, display:"flex", alignItems:"center", justifyContent:"center" }}>
//         <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
//           <rect x="3" y="3" width="6" height="6" rx="1.5" fill="white"/>
//           <rect x="11" y="3" width="6" height="6" rx="1.5" fill="white" opacity="0.7"/>
//           <rect x="3" y="11" width="6" height="6" rx="1.5" fill="white" opacity="0.7"/>
//           <rect x="11" y="11" width="6" height="6" rx="1.5" fill="white" opacity="0.4"/>
//         </svg>
//       </div>
//       <div>
//         <div style={{ fontWeight:700, fontSize:"0.92rem", color:P.ink, lineHeight:1.2, letterSpacing:"-0.01em" }}>NIT Jamshedpur</div>
//         <div style={{ fontWeight:400, fontSize:"0.6rem", color:P.muted, letterSpacing:"0.12em", textTransform:"uppercase" }}>Hostel Portal</div>
//       </div>
//     </div>
//   );
// }

// export default function Navbar({ active, onNav: navigate, onLogin, onRegister, transparent=false, user, onLogout }: {
//   active:Page; onNav:(p:Page)=>void; onLogin:()=>void; onRegister:()=>void; transparent?:boolean;
//   user: { name:string; role:string } | null;
//   onLogout: ()=>void;
// }) {
//   const [menuOpen,    setMenuOpen]    = useState(false);
//   const [hostelOpen,  setHostelOpen]  = useState(false);
//   const [mobileHostels, setMobileHostels] = useState(false);
//   const [profileOpen, setProfileOpen] = useState(false);
//   const onNav = (p:Page) => { navigate(p); window.scrollTo(0,0); };
//   const isAbout   = active === "about";
//   const isHostel  = typeof active === "object";
//   const initials  = user ? user.name.trim().split(" ").map(w=>w[0]).slice(0,2).join("").toUpperCase() : "";

//   return (
//     <nav style={{ position:"sticky", top:0, zIndex:100, background: transparent ? "transparent" : P.bg, borderBottom: transparent ? "none" : `1px solid ${P.border}`, padding:"0 clamp(16px,4vw,52px)" }}>
//       <div style={{ maxWidth:1200, margin:"0 auto", display:"flex", alignItems:"center", height:64, position:"relative" }}>
//         <Logo onClick={()=>onNav("home")}/>

//         {/* desktop links — absolutely centered */}
//         <div style={{ position:"absolute", left:"50%", transform:"translateX(-50%)", display:"flex", gap:"clamp(20px,3vw,40px)", alignItems:"center" }} className="desktop-nav">

//           {/* About */}
//           <span onClick={()=>onNav("about")}
//             style={{ fontWeight:500, fontSize:"0.875rem", color: isAbout ? P.orange : P.body, cursor:"pointer", transition:"color 0.15s", borderBottom:`1.5px solid ${isAbout ? P.orange : "transparent"}`, paddingBottom:1 }}
//             onMouseEnter={e=>{if(!isAbout)(e.currentTarget as HTMLSpanElement).style.color=P.ink;}}
//             onMouseLeave={e=>{if(!isAbout)(e.currentTarget as HTMLSpanElement).style.color=P.body;}}>
//             About
//           </span>

//           {/* Hostels dropdown */}
//           <div style={{ position:"relative" }}
//             onMouseEnter={()=>setHostelOpen(true)}
//             onMouseLeave={()=>setHostelOpen(false)}>
//             <span onClick={()=>setHostelOpen(true)} style={{ fontWeight:500, fontSize:"0.875rem", color: isHostel ? P.orange : P.body, cursor:"pointer", transition:"color 0.15s", borderBottom:`1.5px solid ${isHostel ? P.orange : "transparent"}`, paddingBottom:1, display:"flex", alignItems:"center", gap:4 }}>
//               Hostels
//               <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ transition:"transform 0.2s", transform: hostelOpen?"rotate(180deg)":"none" }}>
//                 <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
//               </svg>
//             </span>
//             {/* bridge: keeps the menu open while the mouse crosses the gap */}
//             {hostelOpen && <div style={{ position:"absolute", top:"100%", left:0, right:0, height:14 }}/>}
//             {hostelOpen && (
//               <div style={{ position:"absolute", top:"calc(100% + 12px)", left:"50%", transform:"translateX(-50%)", background:P.white, border:`1px solid ${P.border}`, borderRadius:14, boxShadow:"0 16px 48px rgba(15,23,42,0.14)", padding:"8px", minWidth:200, zIndex:200 }}>
//                 {/* small arrow */}
//                 <div style={{ position:"absolute", top:-6, left:"50%", transform:"translateX(-50%)", width:12, height:6, overflow:"hidden" }}>
//                   <div style={{ width:12, height:12, background:P.white, border:`1px solid ${P.border}`, transform:"rotate(45deg)", transformOrigin:"50% 50%", marginTop:3 }}/>
//                 </div>
//                 {HOSTELS.map(h=>(
//                   <button key={h.block} onClick={()=>{ onNav({hostel:h.block}); setHostelOpen(false); }}
//                     style={{ display:"flex", alignItems:"center", gap:10, width:"100%", padding:"9px 12px", borderRadius:8, border:"none", background:"none", cursor:"pointer", textAlign:"left", transition:"background 0.12s" }}
//                     onMouseEnter={e=>{(e.currentTarget as HTMLButtonElement).style.background=P.orangeLight;}}
//                     onMouseLeave={e=>{(e.currentTarget as HTMLButtonElement).style.background="none";}}>
//                     <span style={{ width:28, height:28, borderRadius:7, background:P.surface, border:`1px solid ${P.border}`, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, fontSize:"0.72rem", color:P.orange, flexShrink:0 }}>{h.block}</span>
//                     <span onClick={()=>setHostelOpen(true)} style={{ fontWeight:500, fontSize:"0.84rem", color:P.ink }}>{h.name}</span>
//                   </button>
//                 ))}
//               </div>
//             )}
//           </div>

//           {/* Contact */}
//           <span onClick={()=>onNav("contact")}
//             style={{ fontWeight:500, fontSize:"0.875rem", color: active==="contact" ? P.orange : P.body, cursor:"pointer", transition:"color 0.15s", borderBottom:`1.5px solid ${active==="contact" ? P.orange : "transparent"}`, paddingBottom:1 }}
//             onMouseEnter={e=>{if(active!=="contact")(e.currentTarget as HTMLSpanElement).style.color=P.ink;}}
//             onMouseLeave={e=>{if(active!=="contact")(e.currentTarget as HTMLSpanElement).style.color=P.body;}}>
//             Contact
//           </span>
//         </div>

//         {/* Profile avatar — right side, always visible when logged in */}
//         {user && (
//           <div style={{ marginLeft:"auto", position:"relative" }}>
//             <button onClick={()=>setProfileOpen(o=>!o)}
//               style={{ width:38, height:38, borderRadius:"50%", background:`linear-gradient(135deg,${P.orange},${P.orangeHov})`, border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:"white", fontWeight:700, fontSize:"0.82rem", letterSpacing:"0.03em", boxShadow:"0 2px 10px rgba(249,115,22,0.35)", transition:"box-shadow 0.18s" }}
//               onMouseEnter={e=>{(e.currentTarget as HTMLButtonElement).style.boxShadow="0 4px 18px rgba(249,115,22,0.50)";}}
//               onMouseLeave={e=>{(e.currentTarget as HTMLButtonElement).style.boxShadow="0 2px 10px rgba(249,115,22,0.35)";}}>
//               {initials}
//             </button>
//             {profileOpen && (
//               <>
//                 <div onClick={()=>setProfileOpen(false)} style={{ position:"fixed", inset:0, zIndex:199 }}/>
//                 <div style={{ position:"absolute", top:"calc(100% + 10px)", right:0, background:P.white, border:`1px solid ${P.border}`, borderRadius:14, boxShadow:"0 12px 40px rgba(15,23,42,0.14)", padding:"10px", minWidth:200, zIndex:200 }}>
//                   {/* user info header */}
//                   <div style={{ padding:"8px 10px 12px", borderBottom:`1px solid ${P.border}`, marginBottom:6 }}>
//                     <p style={{ fontWeight:700, fontSize:"0.9rem", color:P.ink, margin:"0 0 2px" }}>{user.name}</p>
//                     <p style={{ fontSize:"0.75rem", color:P.muted, margin:0 }}>{user.role}</p>
//                   </div>
//                   <button onClick={()=>{ setProfileOpen(false); onNav("dashboard"); }}
//                     style={{ display:"flex", alignItems:"center", gap:10, width:"100%", padding:"9px 10px", borderRadius:8, border:"none", background:"none", cursor:"pointer", textAlign:"left", transition:"background 0.12s" }}
//                     onMouseEnter={e=>{(e.currentTarget as HTMLButtonElement).style.background=P.orangeLight;}}
//                     onMouseLeave={e=>{(e.currentTarget as HTMLButtonElement).style.background="none";}}>
//                     <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="2" y="2" width="5" height="5" rx="1" fill={P.orange}/><rect x="9" y="2" width="5" height="5" rx="1" fill={P.orange} opacity=".5"/><rect x="2" y="9" width="5" height="5" rx="1" fill={P.orange} opacity=".5"/><rect x="9" y="9" width="5" height="5" rx="1" fill={P.orange} opacity=".25"/></svg>
//                     <span style={{ fontWeight:600, fontSize:"0.875rem", color:P.ink }}>Dashboard</span>
//                   </button>
//                   <button onClick={()=>{ setProfileOpen(false); onLogout(); }}
//                     style={{ display:"flex", alignItems:"center", gap:10, width:"100%", padding:"9px 10px", borderRadius:8, border:"none", background:"none", cursor:"pointer", textAlign:"left", transition:"background 0.12s" }}
//                     onMouseEnter={e=>{(e.currentTarget as HTMLButtonElement).style.background="rgba(239,68,68,0.08)";}}
//                     onMouseLeave={e=>{(e.currentTarget as HTMLButtonElement).style.background="none";}}>
//                     <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 14H3a1 1 0 01-1-1V3a1 1 0 011-1h3M11 11l3-3-3-3M14 8H6" stroke="#ef4444" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
//                     <span style={{ fontWeight:600, fontSize:"0.875rem", color:"#ef4444" }}>Logout</span>
//                   </button>
//                 </div>
//               </>
//             )}
//           </div>
//         )}

//         {/* hamburger for mobile */}
//         <button onClick={()=>setMenuOpen(o=>!o)} className="mobile-nav"
//           style={{ background:"none", border:`1px solid ${P.border}`, borderRadius:8, padding:"6px 10px", cursor:"pointer", color:P.ink, marginLeft: user ? "10px" : "auto" }}>
//           {menuOpen ? "✕" : "☰"}
//         </button>
//       </div>

//       {/* mobile menu */}
//       {menuOpen && (
//         <div className="mobile-nav" style={{ borderTop:`1px solid ${P.border}`, padding:"16px 0 20px", display:"flex", flexDirection:"column", gap:4, maxHeight:"calc(100dvh - 65px)", overflowY:"auto" }}>
//           <span onClick={()=>{onNav("about");setMenuOpen(false);}}
//             style={{ fontWeight:500, fontSize:"0.9rem", color: isAbout ? P.orange : P.body, cursor:"pointer", padding:"8px 0" }}>About</span>
//           <div>
//             <span onClick={()=>setMobileHostels(o=>!o)}
//               style={{ fontWeight:500, fontSize:"0.9rem", color: isHostel ? P.orange : P.body, cursor:"pointer", padding:"8px 0", display:"flex", alignItems:"center", gap:6 }}>
//               Hostels
//               <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ transform: mobileHostels?"rotate(180deg)":"none", transition:"transform 0.2s" }}>
//                 <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
//               </svg>
//             </span>
//             {mobileHostels && (
//               <div style={{ paddingLeft:12, display:"flex", flexDirection:"column", gap:2, marginTop:4 }}>
//                 {HOSTELS.map(h=>(
//                   <button key={h.block} onClick={()=>{onNav({hostel:h.block});setMenuOpen(false);setMobileHostels(false);}}
//                     style={{ display:"flex", alignItems:"center", gap:8, padding:"7px 8px", borderRadius:8, border:"none", background:"none", cursor:"pointer", textAlign:"left" }}
//                     onMouseEnter={e=>{(e.currentTarget as HTMLButtonElement).style.background=P.orangeLight;}}
//                     onMouseLeave={e=>{(e.currentTarget as HTMLButtonElement).style.background="none";}}>
//                     <span style={{ width:24, height:24, borderRadius:6, background:P.surface, border:`1px solid ${P.border}`, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, fontSize:"0.68rem", color:P.orange }}>{h.block}</span>
//                     <span onClick={()=>setHostelOpen(true)} style={{ fontWeight:500, fontSize:"0.84rem", color:P.ink }}>{h.name}</span>
//                   </button>
//                 ))}
//               </div>
//             )}
//           </div>
//           <span onClick={()=>{onNav("contact");setMenuOpen(false);}} style={{ fontWeight:500, fontSize:"0.9rem", color: active==="contact" ? P.orange : P.body, cursor:"pointer", padding:"8px 0" }}>Contact</span>
//         </div>
//       )}
//       <style>{`
//         @media(max-width:640px){ .desktop-nav{display:none!important;} .mobile-nav{display:flex!important;} }
//         @media(min-width:641px){ .mobile-nav{display:none!important;} }
//       `}</style>
//     </nav>
//   );
// }
