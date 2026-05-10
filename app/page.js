export default function HomePage() {
  return (
    <main className="bg-stone-100 text-stone-900">
      {/* HERO SECTION */}
      <section className="relative h-screen w-full overflow-hidden">
        <img
          src="/images/iccha-purti-dham.jpg"
          alt="Red Sandstone Temple"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/30"></div>

        <div className="relative z-10 flex h-full items-center justify-center text-center px-6">
          <div className="max-w-4xl text-white">
            <p className="mb-4 text-sm md:text-base tracking-[4px] uppercase">
              GD STONE INDUSTRIES
            </p>

            <h1 className="text-4xl md:text-7xl font-bold leading-tight mb-6">
              26 Years of Sandstone Craftsmanship
            </h1>

            <p className="text-lg md:text-2xl mb-8 font-light">
              Custom Temples • Jali • Pillars • Architectural Stone Work
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="https://wa.me/918875187047"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#b77b46] hover:bg-[#9d6535] transition px-8 py-4 rounded-md text-white font-semibold"
              >
                WhatsApp Us
              </a>

              <a
                href="tel:+918875187047"
                className="border border-white/70 hover:bg-white hover:text-black transition px-8 py-4 rounded-md text-white font-semibold"
              >
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <img
            src="/images/chhatri-work.jpg"
            alt="Sandstone Chhatri Work"
            className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
          />
        </div>

        <div>
          <p className="uppercase tracking-[3px] text-[#9d6535] font-semibold mb-4">
            About Us
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            Traditional Sandstone Art With Modern Precision
          </h2>

          <p className="text-lg leading-relaxed text-stone-700 mb-8">
            GD STONE INDUSTRIES specializes in handcrafted sandstone temples,
            jali, pillars, carvings, domes, and architectural stone work. With
            over 26 years of experience, we combine traditional artistry with
            high-precision CNC craftsmanship.
          </p>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <h3 className="text-3xl font-bold text-[#9d6535] mb-2">26+</h3>
              <p className="text-stone-600">Years Experience</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <h3 className="text-3xl font-bold text-[#9d6535] mb-2">CNC</h3>
              <p className="text-stone-600">Precision Technology</p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="bg-stone-900 text-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="uppercase tracking-[3px] text-[#d6a06c] font-semibold mb-4">
              What We Do
            </p>

            <h2 className="text-4xl md:text-5xl font-bold">
              Premium Sandstone Work
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              "Sandstone Temples",
              "Sandstone Jali",
              "Carved Pillars",
              "Domes & Chhatri Work",
            ].map((item) => (
              <div
                key={item}
                className="bg-white/10 rounded-2xl p-8 text-center border border-white/10"
              >
                <p className="text-lg font-semibold">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="uppercase tracking-[3px] text-[#9d6535] font-semibold mb-4">
              Our Work
            </p>

            <h2 className="text-4xl md:text-5xl font-bold">
              Premium Sandstone Projects
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <img
                src="/images/iccha-purti-dham.jpg"
                alt="Red Sandstone Temple"
                className="rounded-2xl shadow-xl w-full h-[420px] object-cover"
              />

              <div className="mt-4">
                <h3 className="text-2xl font-bold text-stone-800">
                  Red Sandstone Temple
                </h3>

                <p className="text-stone-600 mt-2">
                  Icchapurti Dham, Aidalpur, Aligarh, Uttar Pradesh
                </p>
              </div>
            </div>

            <div>
              <img
                src="/images/chhatri-work.jpg"
                alt="Sandstone Chhatri Work"
                className="rounded-2xl shadow-xl w-full h-[420px] object-cover"
              />

              <div className="mt-4">
                <h3 className="text-2xl font-bold text-stone-800">
                  Sandstone Chhatri Work
                </h3>

                <p className="text-stone-600 mt-2">
                  Custom carved dome and pillar craftsmanship
                </p>
              </div>
            </div>

            <div>
              <img
                src="/images/temple-entrance.jpg"
                alt="Temple Entrance"
                className="rounded-2xl shadow-xl w-full h-[420px] object-cover"
              />

              <div className="mt-4">
                <h3 className="text-2xl font-bold text-stone-800">
                  Temple Entrance
                </h3>

                <p className="text-stone-600 mt-2">
                  Ornamental sandstone entrance with detailed carving work
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TEMPLE INTERIOR SECTION */}
      <section className="bg-stone-50 py-24">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
          <div>
            <img
              src="/images/temple-interior.jpg"
              alt="Temple Interior Sandstone Work"
              className="rounded-2xl shadow-2xl w-full h-[600px] object-cover"
            />
          </div>

          <div>
            <p className="uppercase tracking-[3px] text-[#9d6535] font-semibold mb-4">
              Interior Craftsmanship
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Handcrafted Temple Interior In Sandstone
            </h2>

            <p className="text-lg text-stone-700 leading-relaxed mb-6">
              Detailed sandstone carvings, ornamental pillars, traditional
              ceiling patterns, handcrafted wall panels, and spiritual interior
              architecture designed with precision and authenticity.
            </p>

            <ul className="space-y-3 text-stone-700 text-lg">
              <li>• Traditional temple stone craftsmanship</li>
              <li>• Premium sandstone carving details</li>
              <li>• Decorative pillars and wall panels</li>
              <li>• Authentic handcrafted finish</li>
            </ul>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-stone-100 py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="uppercase tracking-[3px] text-[#9d6535] font-semibold mb-4">
            Why Choose Us
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-14">
            Quality, Precision & Trust
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              "26+ Years Experience",
              "CNC Precision Work",
              "Custom Designs",
              "Premium Sandstone Finish",
            ].map((item) => (
              <div key={item} className="bg-white rounded-2xl p-8 shadow-lg">
                <p className="text-lg font-semibold text-stone-800">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="bg-stone-900 text-white py-24">
        <div className="max-w-5xl mx-auto text-center px-6">
          <p className="uppercase tracking-[3px] text-[#d6a06c] font-semibold mb-4">
            Contact Us
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            Let’s Build Something Timeless
          </h2>

          <p className="text-lg text-stone-300 mb-10 leading-relaxed">
            Contact us for sandstone temples, jali work, pillars, carvings,
            domes, and custom architectural stone projects.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://wa.me/918875187047"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-700 transition px-8 py-4 rounded-md text-white font-semibold"
            >
              WhatsApp: +91 8875187047
            </a>

            <a
              href="tel:+918875187047"
              className="border border-white/70 hover:bg-white hover:text-black transition px-8 py-4 rounded-md text-white font-semibold"
            >
              Call: +91 8875187047
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-stone-950 text-stone-400 py-8 text-center">
        <p>© 2026 GD STONE INDUSTRIES • Rajasthan, India</p>
      </footer>
    </main>
  );
}