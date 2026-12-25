"use client";

import { useState } from "react";
import Link from "next/link";

import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";

const hostelImages = [
  {
    src: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1600",
    alt: "Hostel building",
    title: "Hostel F & G Block",
  },
  {
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600",
    alt: "Campus building",
    title: "Campus Accommodation",
  },
  {
    src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600",
    alt: "Hostel residence",
    title: "Student Residence",
  },
  {
    src: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1600",
    alt: "Residential building",
    title: "Hostel Facilities",
  },
  {
    src: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1600",
    alt: "Modern accommodation",
    title: "NIT Jamshedpur Hostels",
  },
];

const features = [
  {
    title: "Complaint Tracking",
    description:
      "Submit and monitor the status of every maintenance complaint from your room dashboard.",
  },
  {
    title: "Warden Notices",
    description:
      "Wardens push circulars and announcements directly to their block residents in seconds.",
  },
  {
    title: "Work Orders",
    description:
      "Maintenance jobs flow from student to warden to staff — every step is logged and timestamped.",
  },
  {
    title: "Staff Directory",
    description:
      "A live directory of all wardens and support staff with contact details, always up to date.",
  },
];

const roles = [
  {
    title: "Students",
    description:
      "Register with your institute email, pick your hostel block, and manage everything from your dashboard.",
    color: "#f97316",
  },
  {
    title: "Wardens",
    description:
      "Log in with your official credentials, manage complaints from your block, and send notices to residents.",
    color: "#6366f1",
  },
  {
    title: "Hostel Staff",
    description:
      "Authenticate via mobile OTP, view assigned work orders, and update resolution status in real time.",
    color: "#10b981",
  },
];

export default function Home() {
  const [activeImage, setActiveImage] = useState(0);

  return (
    <>
      <Navbar />

      <main className="pt-16 w-full overflow-hidden">

        {/* ================= HERO SECTION ================= */}

        <section
          id="about"
          className="relative w-full bg-white"
          style={{
            backgroundImage: `
              radial-gradient(ellipse at top right, rgba(254,215,170,0.55), transparent 35%),
              radial-gradient(ellipse at top left, rgba(233,213,255,0.45), transparent 35%),
              radial-gradient(ellipse at bottom center, rgba(186,230,253,0.4), transparent 35%),
              linear-gradient(white, white)
            `,
          }}
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-[46px] pt-16 sm:pt-20 lg:pt-[110px] pb-16 sm:pb-20 lg:pb-[90px]">

            {/* Badge */}
            <div className="flex justify-center mb-8 sm:mb-10">
              <div className="flex flex-wrap justify-center items-center gap-2 bg-white/75 backdrop-blur-md border border-black/[0.08] rounded-full px-3.5 py-1.5">

                <span className="text-[10px] sm:text-[11.52px] font-semibold tracking-[0.69px] text-[#f97316]">
                  NIT JAMSHEDPUR
                </span>

                <span className="w-px h-3 bg-black/[0.15]" />

                <span className="text-[10px] sm:text-[11.52px] text-[#6b7280]">
                  Official Hostel Management System
                </span>

              </div>
            </div>

            {/* Heading */}
            <div className="max-w-[720px] mx-auto text-center">

              <h1 className="text-[36px] sm:text-[48px] md:text-[58px] lg:text-[67.2px] font-bold leading-[1.1] tracking-[-1.5px] text-[#0f172a]">
                Your campus home,{" "}
                <span className="text-[#f97316]">
                  managed simply.
                </span>
              </h1>

              <p className="max-w-[520px] mx-auto mt-5 text-[14px] sm:text-[16px] lg:text-[17.6px] leading-[1.75] text-[#6b7280]">
                A unified platform for NIT Jamshedpur hostel residents,
                wardens, and support staff. File complaints, track
                maintenance, and stay informed.
              </p>

            </div>

            {/* Hero Buttons */}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-3 mt-8 sm:mt-10">

              <Link
                href="/register"
                className="w-full sm:w-auto min-w-[110px] h-[52px] px-8 flex items-center justify-center rounded-[10px] bg-[#f97316] text-white text-[14px] sm:text-[16px] font-semibold shadow-[0px_4px_9px_#f9731659] hover:bg-[#ea580c] transition-colors"
              >
                Get Started
              </Link>

              <Link
                href="/login"
                className="w-full sm:w-auto min-w-[110px] h-[52px] px-8 flex items-center justify-center rounded-[10px] border border-black/[0.12] bg-white/80 text-[#0f172a] text-[14px] sm:text-[16px] font-medium hover:bg-gray-50 transition-colors"
              >
                Login
              </Link>

            </div>

            {/* Hostel Image Carousel */}
            <div
              id="hostels"
              className="max-w-[900px] mx-auto mt-12 sm:mt-14 lg:mt-16"
            >
              <div className="relative w-full aspect-[16/9] sm:aspect-[2/1] overflow-hidden rounded-[14px] sm:rounded-[20px] bg-[#e5e7eb] shadow-[0px_24px_64px_0px_#0f172a2e]">

                {/* Image */}
                <img
                  src={hostelImages[activeImage].src}
                  alt={hostelImages[activeImage].alt}
                  className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300"
                />

                {/* Bottom Gradient */}
                <div className="absolute bottom-0 left-0 w-full h-[40%] bg-gradient-to-t from-[#0f172a]/50 to-transparent" />

                {/* Image Caption */}
                <p className="absolute bottom-5 left-5 sm:bottom-6 sm:left-8 text-white/85 text-[10px] sm:text-[12px] font-medium tracking-[0.72px] uppercase">
                  {hostelImages[activeImage].title}
                </p>

                {/* Carousel Dots */}
                <div className="absolute bottom-5 right-5 sm:bottom-6 sm:right-8 flex items-center gap-[6px]">

                  {hostelImages.map((image, index) => (
                    <button
                      key={image.title}
                      onClick={() => setActiveImage(index)}
                      aria-label={`Show ${image.title}`}
                      aria-current={activeImage === index}
                      className={`h-[6px] rounded-full transition-all duration-300 ${
                        activeImage === index
                          ? "w-[20px] bg-white"
                          : "w-[6px] bg-white/45 hover:bg-white/80"
                      }`}
                    />
                  ))}

                </div>

              </div>
            </div>

          </div>
        </section>


        {/* ================= FEATURES SECTION ================= */}

        <section className="w-full bg-white border-t border-black/[0.08]">

          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-[46px] py-16 sm:py-20 lg:py-[70px]">

            {/* Section Heading */}
            <div className="text-center">

              <p className="text-[10px] sm:text-[11.52px] font-semibold tracking-[1.6px] uppercase text-[#f97316]">
                What the platform does
              </p>

              <h2 className="max-w-[560px] mx-auto mt-3 text-[26px] sm:text-[32px] lg:text-[38.4px] font-bold leading-[1.5] tracking-[-0.77px] text-[#0f172a]">
                Everything a hostel needs, in one place.
              </h2>

            </div>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6 mt-10 sm:mt-12">

              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="min-h-[170px] sm:min-h-[190px] bg-[#f9fafb] border border-black/[0.08] rounded-[14px] p-5 sm:p-6"
                >

                  <div className="w-9 h-1 rounded-full bg-[#f97316]" />

                  <h3 className="mt-4 text-[15.2px] font-semibold leading-[1.5] text-[#0f172a]">
                    {feature.title}
                  </h3>

                  <p className="mt-2.5 text-[13.76px] leading-[1.7] text-[#6b7280]">
                    {feature.description}
                  </p>

                </div>
              ))}

            </div>

          </div>

        </section>


        {/* ================= USER ROLES SECTION ================= */}

        <section className="w-full bg-[#f9fafb] border-t border-black/[0.04]">

          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-[46px] py-16 sm:py-20 lg:py-[70px]">

            {/* Section Heading */}
            <div className="text-center">

              <p className="text-[10px] sm:text-[11.52px] font-semibold tracking-[1.6px] uppercase text-[#f97316]">
                Three roles
              </p>

              <h2 className="max-w-[480px] mx-auto mt-3 text-[26px] sm:text-[32px] lg:text-[38.4px] font-bold leading-[1.5] tracking-[-0.77px] text-[#0f172a]">
                Built for everyone on campus.
              </h2>

            </div>

            {/* Role Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 mt-10 sm:mt-12">

              {roles.map((role) => (
                <div
                  key={role.title}
                  className="min-h-[150px] sm:min-h-[166px] bg-white border border-black/[0.08] rounded-[14px] p-6 sm:p-7"
                >

                  <h3
                    className="text-[16.8px] font-bold leading-[1.5]"
                    style={{ color: role.color }}
                  >
                    {role.title}
                  </h3>

                  <p className="mt-2.5 text-[14.08px] leading-[1.75] text-[#6b7280]">
                    {role.description}
                  </p>

                </div>
              ))}

            </div>

          </div>

        </section>


        {/* ================= CTA SECTION ================= */}

        <section
          id="contact"
          className="w-full bg-white border-t border-black/[0.08]"
        >

          <div className="max-w-[640px] mx-auto px-4 sm:px-6 py-16 sm:py-20 lg:py-[70px] text-center">

            <h2 className="text-[28px] sm:text-[32px] lg:text-[35.2px] font-bold leading-[1.5] tracking-[-0.7px] text-[#0f172a]">
              Ready to get started?
            </h2>

            <p className="mt-3 text-[13px] sm:text-[15.2px] leading-[1.7] text-[#6b7280]">
              Join 1,200+ residents already using the NIT Jamshedpur Hostel Portal.
            </p>

            <Link
              href="/register"
              className="inline-flex items-center justify-center min-w-[173px] h-[50px] px-8 mt-8 rounded-[10px] bg-[#f97316] text-white text-[14px] sm:text-[16px] font-semibold shadow-[0px_4px_9px_#f9731659] hover:bg-[#ea580c] transition-colors"
            >
              Register now
            </Link>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}

// "use client";
// import { useState, useEffect } from "react";
// import Navbar, { P } from "@/components/ui/Navbar";
// import Link from "next/link";
// import Footer from "@/components/ui/Footer";

// const MESH = `
//   radial-gradient(ellipse 70% 55% at 80% 0%,   rgba(254,215,170,0.55) 0%, transparent 70%),
//   radial-gradient(ellipse 55% 50% at 10% 10%,  rgba(233,213,255,0.45) 0%, transparent 65%),
//   radial-gradient(ellipse 50% 45% at 50% 90%,  rgba(186,230,253,0.40) 0%, transparent 70%),
//   radial-gradient(ellipse 40% 40% at 90% 70%,  rgba(254,240,138,0.30) 0%, transparent 60%),
//   #ffffff
// `;

// const SLIDES = [
//   { url:"https://images.unsplash.com/photo-1680084521816-cc1ad0433ceb?w=1400&h=800&fit=crop&auto=format", label:"Hostel E Block" },
//   { url:"https://images.unsplash.com/photo-1725231949188-45d4c2d028b3?w=1400&h=800&fit=crop&auto=format", label:"Hostel F & G Block" },
//   { url:"https://images.unsplash.com/photo-1586764921681-d37bdbf9165a?w=1400&h=800&fit=crop&auto=format", label:"Hostel H Block" },
//   { url:"https://images.unsplash.com/photo-1583050993230-063b163ae2df?w=1400&h=800&fit=crop&auto=format", label:"Hostel I Block" },
//   { url:"https://images.unsplash.com/photo-1772459959498-a4f08d7b68a2?w=1400&h=800&fit=crop&auto=format", label:"Hostel J Block" },
// ];

// export default function HomePage() {
//   const [slide, setSlide] = useState(0);
//   const [fading, setFading] = useState(false);

//   useEffect(()=>{
//     const t = setInterval(()=>{
//       setFading(true);
//       setTimeout(()=>{ setSlide(s=>(s+1)%SLIDES.length); setFading(false); },500);
//     },5000);
//     return ()=>clearInterval(t);
//   },[]);

//   const goTo = (i:number) => {
//     if(i===slide) return;
//     setFading(true);
//     setTimeout(()=>{ setSlide(i); setFading(false); },500);
//   };

//   return (
//     <>
//     <Navbar
//   active="home"
//   onNav={(page) => {
//     if (typeof page === "string") {
//       window.location.href = page === "home" ? "/" : `/${page}`;
//     } else {
//       window.location.href = `/hostels/${page.hostel}`;
//     }
//   }}
//   onLogin={() => (window.location.href = "/login")}
//   onRegister={() => (window.location.href = "/register")}
//   user={null}
//   onLogout={() => {}}
// />
//     <div style={{ background: MESH }}>
//       {/* ── HERO ── */}
//       <section style={{ maxWidth:1200, margin:"0 auto", padding:"clamp(60px,10vw,110px) clamp(16px,4vw,52px) clamp(60px,8vw,90px)", textAlign:"center" }}>

//         {/* Social proof pill */}
//         <div style={{ display:"inline-flex", flexWrap:"wrap", justifyContent:"center", alignItems:"center", gap:8, padding:"6px 14px", borderRadius:999, background:"rgba(255,255,255,0.75)", border:`1px solid ${P.border}`, marginBottom:28, backdropFilter:"blur(6px)" }}>
//           <span style={{ fontSize:"0.72rem", fontWeight:600, color:P.orange, letterSpacing:"0.06em" }}>NIT JAMSHEDPUR</span>
//           <span style={{ width:1, height:12, background:P.border, display:"inline-block" }}/>
//           <span style={{ fontSize:"0.72rem", fontWeight:400, color:P.muted }}>Official Hostel Management System</span>
//         </div>

//         {/* Headline */}
//         <h1 style={{ fontWeight:700, fontSize:"clamp(2.4rem,6vw,4.2rem)", color:P.ink, lineHeight:1.1, letterSpacing:"-0.025em", margin:"0 auto 20px", maxWidth:720 }}>
//           Your campus home,{" "}
//           <span style={{ color:P.orange }}>managed simply.</span>
//         </h1>

//         {/* Sub */}
//         <p style={{ fontSize:"clamp(0.95rem,2vw,1.1rem)", color:P.muted, fontWeight:400, lineHeight:1.75, maxWidth:520, margin:"0 auto 40px" }}>
//           A unified platform for NIT Jamshedpur hostel residents, wardens, and support staff. File complaints, track maintenance, and stay informed.
//         </p>

//         {/* CTAs */}
//         <div className="hero-cta" style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap", marginBottom:64 }}>
//           <Link href="/register"
//             style={{ textDecoration:"none", textAlign:"center", padding:"13px 32px", borderRadius:10, border:"none", background:P.orange, color:P.white, fontWeight:600, fontSize:"1rem", cursor:"pointer", boxShadow:"0 4px 18px rgba(249,115,22,0.35)", transition:"all 0.18s" }}
//             onMouseEnter={e=>{(e.currentTarget as HTMLAnchorElement).style.background=P.orangeHov;(e.currentTarget as HTMLAnchorElement).style.transform="translateY(-1px)";}}
//             onMouseLeave={e=>{(e.currentTarget as HTMLAnchorElement).style.background=P.orange;(e.currentTarget as HTMLAnchorElement).style.transform="none";}}>
//             Get Started
//           </Link>
//           <Link href="/login"
//             style={{ textDecoration:"none", textAlign:"center", padding:"13px 32px", borderRadius:10, border:`1.5px solid ${P.borderMid}`, background:"rgba(255,255,255,0.8)", color:P.ink, fontWeight:500, fontSize:"1rem", cursor:"pointer", backdropFilter:"blur(4px)", transition:"all 0.18s" }}
//             onMouseEnter={e=>{(e.currentTarget as HTMLAnchorElement).style.borderColor=P.orange;(e.currentTarget as HTMLAnchorElement).style.color=P.orange;}}
//             onMouseLeave={e=>{(e.currentTarget as HTMLAnchorElement).style.borderColor=P.borderMid;(e.currentTarget as HTMLAnchorElement).style.color=P.ink;}}>
//             Login
//           </Link>
//         </div>

//         {/* Hostel photo carousel */}
//         <div className="hero-slider" style={{ position:"relative", borderRadius:20, overflow:"hidden", boxShadow:"0 24px 64px rgba(15,23,42,0.18)", maxWidth:900, margin:"0 auto", background:"#e5e7eb" }}>
//           <img src={SLIDES[slide].url} alt={SLIDES[slide].label}
//             style={{ width:"100%", height:"100%", objectFit:"cover", opacity: fading?0:1, transition:"opacity 0.5s ease" }}/>
//           {/* overlay gradient bottom */}
//           <div style={{ position:"absolute", bottom:0, left:0, right:0, height:"40%", background:"linear-gradient(to top, rgba(15,23,42,0.5), transparent)" }}/>
//           {/* label */}
//           <span style={{ position:"absolute", bottom:16, left:20, color:"rgba(255,255,255,0.85)", fontSize:"0.75rem", fontWeight:500, letterSpacing:"0.06em", textTransform:"uppercase" }}>
//             {SLIDES[slide].label}
//           </span>
//           {/* dots */}
//           <div style={{ position:"absolute", bottom:14, right:16, display:"flex", gap:6 }}>
//             {SLIDES.map((_,i)=>(
//               <button key={i} onClick={()=>goTo(i)}
//                 style={{ padding:0, border:"none", cursor:"pointer", borderRadius:99, background: i===slide?"white":"rgba(255,255,255,0.45)", width: i===slide?20:6, height:6, transition:"all 0.3s" }}/>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ── FEATURES STRIP ── */}
//       <section style={{ background:"white", borderTop:`1px solid ${P.border}`, padding:"clamp(48px,6vw,72px) clamp(16px,4vw,52px)" }}>
//         <div style={{ maxWidth:1100, margin:"0 auto" }}>
//           <p style={{ textAlign:"center", fontSize:"0.72rem", fontWeight:600, color:P.orange, letterSpacing:"0.14em", textTransform:"uppercase", marginBottom:12 }}>What the platform does</p>
//           <h2 style={{ textAlign:"center", fontWeight:700, fontSize:"clamp(1.6rem,3.5vw,2.4rem)", color:P.ink, letterSpacing:"-0.02em", margin:"0 auto 48px", maxWidth:560 }}>
//             Everything a hostel needs, in one place.
//           </h2>
//           <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(min(220px,100%),1fr))", gap:24 }}>
//             {[
//               { title:"Complaint Tracking",  body:"Submit and monitor the status of every maintenance complaint from your room dashboard." },
//               { title:"Warden Notices",       body:"Wardens push circulars and announcements directly to their block residents in seconds." },
//               { title:"Work Orders",          body:"Maintenance jobs flow from student to warden to staff — every step is logged and timestamped." },
//               { title:"Staff Directory",      body:"A live directory of all wardens and support staff with contact details, always up to date." },
//             ].map(f=>(
//               <div key={f.title} style={{ padding:24, borderRadius:14, border:`1px solid ${P.border}`, background:P.surface, transition:"all 0.18s" }}
//                 onMouseEnter={e=>{(e.currentTarget as HTMLDivElement).style.borderColor=P.orangeBorder;(e.currentTarget as HTMLDivElement).style.boxShadow="0 4px 20px rgba(249,115,22,0.10)";}}
//                 onMouseLeave={e=>{(e.currentTarget as HTMLDivElement).style.borderColor=P.border;(e.currentTarget as HTMLDivElement).style.boxShadow="none";}}>
//                 <div style={{ width:36, height:4, borderRadius:4, background:P.orange, marginBottom:16 }}/>
//                 <h3 style={{ fontWeight:600, fontSize:"0.95rem", color:P.ink, margin:"0 0 10px" }}>{f.title}</h3>
//                 <p style={{ fontWeight:400, fontSize:"0.86rem", color:P.muted, lineHeight:1.7, margin:0 }}>{f.body}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ── WHO IT'S FOR ── */}
//       <section style={{ padding:"clamp(48px,6vw,72px) clamp(16px,4vw,52px)", background:P.surface }}>
//         <div style={{ maxWidth:1100, margin:"0 auto" }}>
//           <p style={{ textAlign:"center", fontSize:"0.72rem", fontWeight:600, color:P.orange, letterSpacing:"0.14em", textTransform:"uppercase", marginBottom:12 }}>Three roles</p>
//           <h2 style={{ textAlign:"center", fontWeight:700, fontSize:"clamp(1.6rem,3.5vw,2.4rem)", color:P.ink, letterSpacing:"-0.02em", margin:"0 auto 48px", maxWidth:480 }}>
//             Built for everyone on campus.
//           </h2>
//           <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(min(260px,100%),1fr))", gap:24 }}>
//             {[
//               { role:"Students",    color:"#f97316", desc:"Register with your institute email, pick your hostel block, and manage everything from your dashboard." },
//               { role:"Wardens",     color:"#6366f1", desc:"Log in with your official credentials, manage complaints from your block, and send notices to residents." },
//               { role:"Hostel Staff",color:"#10b981", desc:"Authenticate via mobile OTP, view assigned work orders, and update resolution status in real time." },
//             ].map(r=>(
//               <div key={r.role} style={{ padding:28, borderRadius:14, background:P.white, border:`1px solid ${P.border}` }}>
//                 <div style={{ fontWeight:700, fontSize:"1.05rem", color:r.color, marginBottom:10 }}>{r.role}</div>
//                 <p style={{ fontWeight:400, fontSize:"0.88rem", color:P.muted, lineHeight:1.75, margin:0 }}>{r.desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ── CTA BANNER ── */}
//       <section style={{ padding:"clamp(48px,6vw,72px) clamp(16px,4vw,52px)", background:P.white, borderTop:`1px solid ${P.border}` }}>
//         <div style={{ maxWidth:640, margin:"0 auto", textAlign:"center" }}>
//           <h2 style={{ fontWeight:700, fontSize:"clamp(1.6rem,3.5vw,2.2rem)", color:P.ink, letterSpacing:"-0.02em", margin:"0 0 16px" }}>
//             Ready to get started?
//           </h2>
//           <p style={{ color:P.muted, fontSize:"0.95rem", lineHeight:1.7, margin:"0 0 32px" }}>
//             Join 1,200+ residents already using the NIT Jamshedpur Hostel Portal.
//           </p>
//           <Link href="/register"
//             style={{ display:"inline-block", textDecoration:"none", textAlign:"center", padding:"13px 36px", borderRadius:10, border:"none", background:P.orange, color:P.white, fontWeight:600, fontSize:"1rem", cursor:"pointer", boxShadow:"0 4px 18px rgba(249,115,22,0.35)", transition:"all 0.18s" }}
//             onMouseEnter={e=>{(e.currentTarget as HTMLAnchorElement).style.background=P.orangeHov;}}
//             onMouseLeave={e=>{(e.currentTarget as HTMLAnchorElement).style.background=P.orange;}}>
//             Register now
//           </Link>
//         </div>
//       </section>

//       <Footer/>
//       <style>{`
//         .hero-slider{aspect-ratio:16/7;}
//         @media(max-width:640px){ .hero-slider{aspect-ratio:4/3;} }
//         @media(max-width:400px){ .hero-cta a{width:100%;} }
//       `}</style>
//     </div>
//     </>
//   );
// }
