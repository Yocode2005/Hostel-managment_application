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