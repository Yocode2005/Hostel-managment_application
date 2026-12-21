import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";

const roles = [
  {
    title: "Students",
    color: "#f97316",
    description:
      "Register with your institute email, select your hostel block and room, and file complaints or track maintenance from your personal dashboard.",
  },
  {
    title: "Wardens",
    color: "#6366f1",
    description:
      "Log in with official credentials, receive and resolve complaints from your block, update statuses, and publish notices to residents.",
  },
  {
    title: "Hostel Staff",
    color: "#10b981",
    description:
      "Authenticate via mobile OTP, view assigned maintenance work orders, and update resolution progress in real time.",
  },
];

const features = [
  {
    title: "Complaint management",
    description:
      "Submit, track, and resolve maintenance complaints — from your phone, in seconds.",
  },
  {
    title: "Maintenance requests",
    description:
      "Work orders flow from student to warden to staff. Fully logged with timestamps.",
  },
  {
    title: "Hostel notices",
    description:
      "Wardens publish notices and circulars directly to block residents or campus-wide.",
  },
  {
    title: "Staff directory",
    description:
      "A live directory of all wardens, assistants, and staff — with contact details.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="pt-16 w-full overflow-hidden">

        {/* ================= HERO SECTION ================= */}

        <section
          className="w-full bg-white relative"
          style={{
            backgroundImage: `
              radial-gradient(ellipse at top right, rgba(254,215,170,0.55), transparent 35%),
              radial-gradient(ellipse at top left, rgba(233,213,255,0.45), transparent 35%),
              radial-gradient(ellipse at bottom center, rgba(186,230,253,0.4), transparent 35%)
            `,
          }}
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-[46px] pt-20 sm:pt-24 lg:pt-[100px] pb-16 sm:pb-20">

            <p className="text-center text-[11.52px] font-semibold tracking-[1.6px] uppercase text-[#f97316]">
              About the platform
            </p>

            <h1 className="max-w-[640px] mx-auto mt-4 text-center text-[34px] sm:text-[42px] md:text-[48px] lg:text-[54.4px] font-bold leading-[1.1] tracking-[-1.08px] text-[#0f172a]">
              Built for the people who call this campus home.
            </h1>

            <p className="max-w-[500px] mx-auto mt-5 text-center text-[14px] sm:text-[16px] lg:text-[16.8px] leading-[1.8] text-[#6b7280]">
              Managing a hostel the old way — notice boards, phone calls,
              paper registers — meant things fell through the cracks.
              We built this platform to fix that.
            </p>

          </div>
        </section>


        {/* ================= WHY WE BUILT THIS ================= */}

        <section className="w-full bg-white border-t border-black/[0.08]">

          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-[46px] py-16 sm:py-20 lg:py-[82px]">

            <div className="max-w-[1050px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-[58px] items-center">

              {/* Left Content */}

              <div>

                <p className="text-[11.2px] font-semibold tracking-[1.56px] uppercase text-[#f97316]">
                  Why we built this
                </p>

                <h2 className="max-w-[500px] mt-4 text-[28px] sm:text-[32px] lg:text-[35.2px] font-bold leading-[1.2] tracking-[-0.7px] text-[#0f172a]">
                  A hostel problem with a simple solution.
                </h2>

                <p className="mt-5 text-[14px] sm:text-[14.88px] leading-[1.85] text-[#6b7280]">
                  Every semester, hundreds of students face the same
                  frustrations — a broken tap with no clear way to report
                  it, a maintenance request lost in a WhatsApp group,
                  a warden unreachable by phone.
                </p>

              </div>


              {/* Right Information Card */}

              <div className="bg-[#f9fafb] border border-black/[0.08] rounded-[16px] p-6 sm:p-7">

                <p className="text-[14px] sm:text-[14.88px] leading-[1.85] text-[#6b7280]">
                  The NIT Jamshedpur Hostel Portal replaces that chaos
                  with clarity. Every complaint is logged, every request
                  is tracked, and every stakeholder stays informed —
                  in real time, from any device.
                </p>


                {/* Statistics */}

                <div className="grid grid-cols-3 gap-3 sm:gap-4 mt-7">

                  <div>
                    <h3 className="text-[22px] sm:text-[24px] font-bold tracking-[-0.48px] text-[#f97316]">
                      1,200+
                    </h3>

                    <p className="mt-1 text-[11px] sm:text-[12px] text-[#6b7280]">
                      Residents
                    </p>
                  </div>

                  <div>
                    <h3 className="text-[22px] sm:text-[24px] font-bold tracking-[-0.48px] text-[#f97316]">
                      8
                    </h3>

                    <p className="mt-1 text-[11px] sm:text-[12px] text-[#6b7280]">
                      Hostel blocks
                    </p>
                  </div>

                  <div>
                    <h3 className="text-[22px] sm:text-[24px] font-bold tracking-[-0.48px] text-[#f97316]">
                      80+
                    </h3>

                    <p className="mt-1 text-[11px] sm:text-[12px] text-[#6b7280]">
                      Support staff
                    </p>
                  </div>

                </div>

              </div>

            </div>

          </div>

        </section>


        {/* ================= HOW IT WORKS ================= */}

        <section className="w-full bg-[#f9fafb] border-t border-black/[0.08]">

          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-[46px] py-16 sm:py-20 lg:py-[82px]">

            <div className="max-w-[1050px] mx-auto">

              <p className="text-[11.2px] font-semibold tracking-[1.56px] uppercase text-[#f97316]">
                How it works
              </p>

              <h2 className="max-w-[420px] mt-4 text-[28px] sm:text-[32px] lg:text-[35.2px] font-bold leading-[1.3] tracking-[-0.7px] text-[#0f172a]">
                Three roles. One shared platform.
              </h2>


              {/* Role Cards */}

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">

                {roles.map((role) => (
                  <div
                    key={role.title}
                    className="bg-white border border-black/[0.08] rounded-[14px] p-6 min-h-[190px]"
                  >

                    <div
                      className="w-8 h-1 rounded-full"
                      style={{ backgroundColor: role.color }}
                    />

                    <h3 className="mt-4 text-[16px] font-bold leading-6 text-[#0f172a]">
                      {role.title}
                    </h3>

                    <p className="mt-3 text-[14.08px] leading-[1.75] text-[#6b7280]">
                      {role.description}
                    </p>

                  </div>
                ))}

              </div>

            </div>

          </div>

        </section>


        {/* ================= FEATURES SECTION ================= */}

        <section className="w-full bg-white border-t border-black/[0.08]">

          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-[46px] py-16 sm:py-20 lg:py-[82px]">

            <div className="max-w-[1050px] mx-auto">

              <p className="text-[11.2px] font-semibold tracking-[1.56px] uppercase text-[#f97316]">
                Features
              </p>

              <h2 className="max-w-[500px] mt-4 text-[28px] sm:text-[32px] lg:text-[35.2px] font-bold leading-[1.3] tracking-[-0.7px] text-[#0f172a]">
                Everything you need, nothing you don't.
              </h2>


              {/* Feature Grid */}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mt-10 border border-black/[0.08] rounded-[14px] overflow-hidden">

                {features.map((feature, index) => (
                  <div
                    key={feature.title}
                    className={`bg-white p-6 sm:p-7 min-h-[150px] ${
                      index !== 0
                        ? "border-t sm:border-t-0 sm:border-l border-black/[0.08]"
                        : ""
                    }`}
                  >

                    <h3 className="text-[15.2px] font-semibold leading-[1.5] text-[#0f172a]">
                      {feature.title}
                    </h3>

                    <p className="mt-2.5 text-[13.76px] leading-[1.7] text-[#6b7280]">
                      {feature.description}
                    </p>

                  </div>
                ))}

              </div>

            </div>

          </div>

        </section>


        {/* ================= CLOSING STATEMENT ================= */}

        <section className="w-full bg-[#f9fafb] border-t border-black/[0.08]">

          <div className="max-w-[560px] mx-auto px-4 sm:px-6 py-16 sm:py-20 lg:py-[80px] text-center">

            <h2 className="text-[20px] sm:text-[22px] lg:text-[24px] font-semibold italic leading-[1.5] text-[#0f172a]">
              "A well-managed hostel is part of a good education."
            </h2>

            <p className="mt-5 text-[13px] sm:text-[14.08px] leading-[1.75] text-[#6b7280]">
              This platform was built for the NIT Jamshedpur community —
              to make campus life a little smoother for every student,
              warden, and staff member.
            </p>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}