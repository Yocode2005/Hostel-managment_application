"use client";

import Image from "next/image";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";

type Member = {
  name: string;
  role: "Chief Warden" | "Co-Warden" | "Support Staff";
  hostel: string;
  phone: string;
  email?: string;
  image: string;
};

const members: Member[] = [
  {
    name: "Dr. Amit Kumar Singh",
    role: "Chief Warden",
    hostel: "Hostel E Block",
    phone: "+91 90000 00001",
    email: "chiefwarden@example.com",
    image: "https://i.pravatar.cc/400?img=12",
  },
  {
    name: "Dr. Priya Sharma",
    role: "Co-Warden",
    hostel: "Hostel E Block",
    phone: "+91 90000 00002",
    email: "cowarden@example.com",
    image: "https://i.pravatar.cc/400?img=47",
  },
  {
    name: "Ramesh Yadav",
    role: "Support Staff",
    hostel: "Hostel E Block",
    phone: "+91 90000 00010",
    image: "https://i.pravatar.cc/400?img=13",
  },
  {
    name: "Suresh Mahto",
    role: "Support Staff",
    hostel: "Hostel E Block",
    phone: "+91 90000 00011",
    image: "https://i.pravatar.cc/400?img=14",
  },
  {
    name: "Mohan Prasad",
    role: "Support Staff",
    hostel: "Hostel E Block",
    phone: "+91 90000 00012",
    image: "https://i.pravatar.cc/400?img=15",
  },
  {
    name: "Dr. Rajesh Verma",
    role: "Chief Warden",
    hostel: "Hostel F Block",
    phone: "+91 90000 00021",
    email: "warden.f@example.com",
    image: "https://i.pravatar.cc/400?img=11",
  },
  {
    name: "Dr. Sunita Patel",
    role: "Co-Warden",
    hostel: "Hostel F Block",
    phone: "+91 90000 00022",
    email: "cowarden.f@example.com",
    image: "https://i.pravatar.cc/400?img=44",
  },
  {
    name: "Dinesh Kumar",
    role: "Support Staff",
    hostel: "Hostel F Block",
    phone: "+91 90000 00030",
    image: "https://i.pravatar.cc/400?img=16",
  },
  {
    name: "Vinod Singh",
    role: "Support Staff",
    hostel: "Hostel F Block",
    phone: "+91 90000 00031",
    image: "https://i.pravatar.cc/400?img=17",
  },
];

const roleStyles = {
  "Chief Warden": "bg-orange-50 text-orange-600",
  "Co-Warden": "bg-indigo-50 text-indigo-600",
  "Support Staff": "bg-emerald-50 text-emerald-600",
};

function ContactCard({ member }: { member: Member }) {
  return (
    <article className="w-[220px] shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-40 w-full bg-gray-100">
        <Image
          src={member.image}
          alt={member.name}
          fill
          sizes="220px"
          className="object-cover"
          unoptimized
        />
      </div>

      <div className="min-h-[150px] p-4">
        <span
          className={`inline-flex rounded-md px-2.5 py-1 text-[10px] font-semibold ${roleStyles[member.role]}`}
        >
          {member.role}
        </span>

        <h3 className="mt-3 truncate text-[14px] font-semibold text-[#0f172a]">
          {member.name}
        </h3>

        <p className="mt-1 text-xs text-gray-500">{member.hostel}</p>

        <div className="mt-4 space-y-2 text-[11px] text-gray-600">
          <a
            href={`tel:${member.phone.replaceAll(" ", "")}`}
            className="flex items-center gap-2 transition hover:text-orange-500"
          >
            <span>☎</span>
            <span>{member.phone}</span>
          </a>

          {member.email && (
            <a
              href={`mailto:${member.email}`}
              className="flex items-center gap-2 truncate transition hover:text-orange-500"
            >
              <span>✉</span>
              <span className="truncate">{member.email}</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function InfoCard({
  icon,
  title,
  children,
}: {
  icon: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-md">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-50 text-xl">
        {icon}
      </div>

      <h3 className="mt-5 text-base font-semibold text-[#0f172a]">
        {title}
      </h3>

      <div className="mt-2 text-sm leading-6 text-gray-500">{children}</div>
    </div>
  );
}

export default function ContactPage() {
  // Duplicate the list to create a continuous carousel.
  const carouselMembers = [...members, ...members];

  return (
    <>
      <Navbar />

      <main className="overflow-hidden bg-white pt-16">
        {/* Hero Section */}
        <section className="px-5 pb-12 pt-20 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-6xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[1.8px] text-[#f97316]">
              Directory
            </p>

            <h1 className="mx-auto mt-5 max-w-2xl text-4xl font-bold leading-tight tracking-tight text-[#0f172a] sm:text-5xl lg:text-[51px]">
              Meet everyone at the hostels.
            </h1>

            <p className="mx-auto mt-5 max-w-[420px] text-base leading-7 text-gray-500">
              All wardens, co-wardens, and support staff across every NIT
              Jamshedpur hostel block — in one place.
            </p>

            {/* Role Legend */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span className="h-2 w-2 rounded-sm bg-[#f97316]" />
                Chief Warden
              </div>

              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span className="h-2 w-2 rounded-sm bg-[#6366f1]" />
                Co-Warden
              </div>

              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span className="h-2 w-2 rounded-sm bg-[#10b981]" />
                Support Staff
              </div>
            </div>
          </div>
        </section>

        {/* Moving Staff Carousel */}
        <section className="relative pb-20">
          <div className="carousel-mask overflow-hidden">
            <div className="staff-track flex w-max gap-5 py-3">
              {carouselMembers.map((member, index) => (
                <ContactCard
                  key={`${member.name}-${index}`}
                  member={member}
                />
              ))}
            </div>
          </div>

          <p className="mt-5 text-center text-xs text-gray-400">
            Meet the people who help keep our hostels running.
          </p>
        </section>

        {/* Contact Information */}
        <section className="border-t border-gray-100 bg-[#f9fafb] px-5 py-16 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-5xl">
            <div className="mb-10 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[1.8px] text-[#f97316]">
                Get in touch
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0f172a] sm:text-4xl">
                We're here to help.
              </h2>

              <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-gray-500">
                Have a question or need assistance? Reach out to the hostel
                administration through the details below.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <InfoCard icon="📍" title="Campus Address">
                NIT Jamshedpur, Adityapur, Jharkhand — 831014
              </InfoCard>

              <InfoCard icon="📞" title="Hostel Office">
                <a
                  href="tel:+916572378800"
                  className="transition hover:text-orange-500"
                >
                  +91 657 237 8800
                </a>
              </InfoCard>

              <InfoCard icon="✉️" title="General Email">
                <a
                  href="mailto:hostel@example.com"
                  className="transition hover:text-orange-500"
                >
                  hostel@example.com
                </a>
              </InfoCard>

              <InfoCard icon="🕘" title="Office Hours">
                Monday – Saturday
                <br />
                9:00 AM – 5:00 PM
              </InfoCard>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Carousel Animation */}
      <style jsx>{`
        .carousel-mask {
          width: 100%;
          -webkit-mask-image: linear-gradient(
            to right,
            transparent,
            black 7%,
            black 93%,
            transparent
          );
          mask-image: linear-gradient(
            to right,
            transparent,
            black 7%,
            black 93%,
            transparent
          );
        }

        .staff-track {
          animation: move-left 65s linear infinite;
        }

        .carousel-mask:hover .staff-track {
          animation-play-state: paused;
        }

        @keyframes move-left {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .staff-track {
            animation: none;
          }
        }
      `}</style>
    </>
  );
}
