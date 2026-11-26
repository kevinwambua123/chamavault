import { Scale, Handshake, Users } from "lucide-react";
function About() {
  return (
    <section className="w-full mb-8 mt-8">
      <div className="relative bg-[#063D30] overflow-hidden">
        <div
          className="absolute inset-0 opacity-20 pointer-events-none
          bg-[linear-gradient(130deg,transparent_48%,#D6AA46_49%,transparent_50%)]
          "
        ></div>

        <div className="relative  mx-auto px-6 lg:px-12 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10">
            <div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#E7BD50] leading-tight mb-3">
                Our Mission —
                <br />
                Building Trust in Chamas
              </h1>

              <p className="text-[#FFE6A0] text-base md:text-lg font-medium leading-relaxed max-w-xl mb-5">
                Empowering community savings groups across Kenya with
                transparency, trust, and technology.
              </p>

              <div className="flex flex-wrap gap-3">
                <button className="bg-[#E7BD50] text-[#063D30] px-6 py-3 rounded-lg font-bold hover:bg-[#F2CF70] transition duration-300">
                  Join a Chama Today
                </button>

                <button className="border border-[#D6AA46] text-[#E7BD50] px-6 py-3 rounded-lg font-semibold hover:bg-[#D6AA46] hover:text-[#063D30] transition duration-300">
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#F8F3E5]">
        <div className=" mx-auto px-6 lg:px-12 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.6fr] gap-10 items-center">
            <div>
              <h2 className="text-3xl font-extrabold text-[#063D30] mb-5">
                Our Story
              </h2>

              <p className="text-gray-700 text-sm md:text-base leading-7">
                Founded in 2026 in Nairobi, Kenya, ChamaVault was born from a
                simple idea — to make traditional chama savings safer,
                transparent, and more accessible. What started as a local
                solution to help neighbors keep track of contributions and
                payouts has now grown into a trusted platform supporting
                hundreds of chamas across the North Rift region.
              </p>

              <p className="text-gray-700 text-sm md:text-base leading-7 mt-4">
                We understand the heart of chama is community — family, friends,
                and neighbors coming together to build wealth together.
              </p>
            </div>

            <div className="bg-[#063D30] rounded-xl p-5 md:p-7 shadow-lg border border-[#D6AA46]/50">
              <h2 className="text-2xl font-bold text-[#E7BD50] text-center mb-7">
                Our Core Values
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="border border-[#D6AA46]/70 rounded-lg p-5 text-center hover:bg-[#0B4B3A] transition">
                  <Scale size={35} className="text-[#E7BD50] mx-auto mb-3" />

                  <h3 className="text-[#E7BD50] font-bold text-lg mb-3">
                    Transparency
                  </h3>

                  <p className="text-[#FFE6A0] text-sm leading-6">
                    Clear records, open balances, and real-time updates for
                    every member. No hidden fees. No surprises.
                  </p>
                </div>

                <div className="border border-[#D6AA46]/70 rounded-lg p-5 text-center hover:bg-[#0B4B3A] transition">
                  <Handshake
                    size={35}
                    className="text-[#E7BD50] mx-auto mb-3"
                  />

                  <h3 className="text-[#E7BD50] font-bold text-lg mb-3">
                    Trust
                  </h3>

                  <p className="text-[#FFE6A0] text-sm leading-6">
                    Built on trust and accountability. Secure, reliable, and
                    designed to protect every contribution.
                  </p>
                </div>

                <div className="border border-[#D6AA46]/70 rounded-lg p-5 text-center hover:bg-[#0B4B3A] transition">
                  <Users size={35} className="text-[#E7BD50] mx-auto mb-3" />

                  <h3 className="text-[#E7BD50] font-bold text-lg mb-3">
                    Community
                  </h3>

                  <p className="text-[#FFE6A0] text-sm leading-6">
                    We exist to strengthen communities. Empowering groups to
                    save together and grow together.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
