"use client";

import Image from "next/image";
import { Phone, Star } from "lucide-react";

export default function Home() {
  const services = [ { name: "Deluxe Haircut", duration: "30 min", price: "$30–35", description: "Premium men's haircut with attention to detail, includes neck shave and hot towel.", }, { name: "Deluxe Hot Shave", duration: "30 min", price: "$35", description: "Traditional hot towel straight razor shave with premium oils and after-shave moisturizer.", }, { name: "Haircut & Hot Shave Combo", duration: "45 min", price: "$60", description: "Full haircut experience, including our signature hot shave.", }, { name: "Deluxe Haircut & Beard", duration: "45 min", price: "$55", description: "Premium haircut combined with a deluxe beard trim and styling.", }, { name: "Signature Beard Trim", duration: "30 min", price: "$30", description: "Signature beard trim with razor line-up for a sharp finish.", }, { name: "Signature Flat Top", duration: "30 min", price: "$35", description: "Hair cut so the top appears flat and structured.", }, { name: "Bald Fade", duration: "30 min", price: "$35", description: "Seamless fade blending hair to skin for a modern look.", }, { name: "Deluxe Head Shave", duration: "30 min", price: "$35", description: "Clean straight-razor shave with hot towel treatment.", }, { name: "Father & Son Haircut", duration: "1 hr", price: "$60", description: "Special haircut package for both father and son.", }, { name: "Neck Shave Up", duration: "15 min", price: "$15", description: "Clean neck shave using a straight razor.", }, { name: "Deluxe Facial & Head Shave", duration: "1 hr", price: "$70", description: "Complete facial and head treatment with hot towels.", }, { name: "Shape Up", duration: "15 min", price: "$20", description: "Quick touch-up for clean hairlines.", }, { name: "Goatee Trim", duration: "15 min", price: "$10", description: "Detailed goatee shaping and trimming.", }, { name: "Shampoo", duration: "15 min", price: "$10", description: "Refreshing shampoo with premium products.", }, { name: "Hair Color", duration: "2h 30min", price: "$45", description: "Professional men's hair coloring customized to your needs.", }, ];

  return (
    <main className="bg-[#0b0b0b] text-[#f5f5f5] scroll-smooth">

      {/* NAVBAR */}
      <header className="fixed top-0 w-full z-50 bg-[#0b0b0b]/80 backdrop-blur border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="font-semibold tracking-widest text-[#C9A14A]">
            BARBER STUDIO
          </h1>

          <a
            href="#contact"
            className="border border-[#C9A14A] text-[#C9A14A] px-4 py-2 text-sm rounded-full hover:bg-[#C9A14A] hover:text-black transition"
          >
            Book Now
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="relative h-screen flex items-center justify-center text-center">
        <Image
          src="/hero.jpg"
          fill
          className="object-cover"
          alt="Barber"
          priority
        />

        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 px-6">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">
            Elevate Your Style
          </h2>

          <p className="text-gray-400 mb-6">
            Premium grooming experience tailored for modern men
          </p>

          <div className="flex justify-center gap-4">
            <a
              href="#contact"
              className="bg-[#C9A14A] text-black px-6 py-3 rounded-full font-medium hover:opacity-90 transition"
            >
              Book Appointment
            </a>

            <a
              href="tel:+213000000000"
              className="border border-[#C9A14A] px-6 py-3 rounded-full text-[#C9A14A] hover:bg-[#C9A14A] hover:text-black transition"
            >
              Call Now
            </a>
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="py-10 text-center border-b border-white/10">
        <p className="flex justify-center items-center gap-2 text-gray-400">
          <Star size={16} className="text-[#C9A14A]" /> 4.9 Rating from 120+ clients
        </p>
      </section>

      {/* SERVICES */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h3 className="text-4xl font-semibold mb-4 text-[#C9A14A]">
            Our Services
          </h3>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Premium barbering services tailored to make you look and feel your best.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div
              key={i}
              className="border border-white/5 bg-[#111111] rounded-xl p-6 hover:border-[#C9A14A]/40 hover:shadow-[0_0_20px_rgba(201,161,74,0.15)] transition"
            >
              <div className="flex justify-between mb-3">
                <h4 className="text-lg font-semibold text-[#C9A14A]">
                  {service.name}
                </h4>
                <span className="text-sm text-gray-500">
                  {service.duration}
                </span>
              </div>

              <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                {service.description}
              </p>

              <div className="text-white font-medium">
                {service.price}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section className="px-6 max-w-6xl mx-auto pb-20">
        <h3 className="text-3xl font-semibold text-center mb-12 text-[#C9A14A]">
          Our Work
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {["/g1.jpg", "/g2.jpg", "/g3.jpg", "/g4.jpg", "/g5.jpg", "/g6.webp"].map(
            (img, i) => (
              <div key={i} className="relative h-48 md:h-64 overflow-hidden rounded-lg">
                <Image
                  src={img}
                  fill
                  className="object-cover grayscale hover:grayscale-0 transition duration-500"
                  alt="Gallery"
                />
              </div>
            )
          )}
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-20 px-6 bg-[#111111]">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div className="relative h-80">
            <Image
              src="/barber.jpg"
              fill
              className="object-cover rounded-xl"
              alt="Barber"
            />
          </div>

          <div>
            <h3 className="text-3xl font-semibold mb-4 text-[#C9A14A]">
              About the Barber
            </h3>
            <p className="text-gray-400 leading-relaxed">
              With over 5 years of experience, we specialize in modern fades,
              clean cuts, and beard styling. Our mission is simple: make you look
              sharp and confident every time.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="py-20 px-6 text-center bg-gradient-to-b from-black to-[#111111]"
      >
        <h3 className="text-3xl font-semibold mb-6 text-[#C9A14A]">
          Ready for Your Next Cut?
        </h3>

        <div className="flex justify-center gap-4 flex-wrap">
          <a
            href="tel:+213000000000"
            className="bg-[#C9A14A] text-black px-6 py-3 rounded-full font-medium flex items-center gap-2 hover:opacity-90 transition"
          >
            <Phone size={16} /> Call Now
          </a>

          <a
            href="https://wa.me/213000000000"
            className="border border-[#C9A14A] px-6 py-3 rounded-full text-[#C9A14A] hover:bg-[#C9A14A] hover:text-black transition"
          >
            WhatsApp
          </a>
        </div>
      </section>
{/* LOCATION */}
<section className="py-20 px-6 bg-black">
  <div className="max-w-6xl mx-auto">

    <div className="text-center mb-12">
      <h3 className="text-3xl font-semibold text-[#C9A14A] mb-4">
        Visit Us
      </h3>
      <p className="text-gray-400">
      Find us easily and walk in anytime — we’re ready for you.
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-10 items-center">

      {/* MAP */}
      <div className="w-full h-[350px] rounded-xl overflow-hidden border border-white/10">
        <iframe
          src="https://www.google.com/maps?q=36.6903,2.8806&z=15&output=embed"
          className="w-full h-full border-0"
          loading="lazy"
          allowFullScreen
        />
      </div>

      {/* INFO */}
      <div className="space-y-4">
        <div>
          <h4 className="text-[#C9A14A] font-semibold">Address</h4>
          <p className="text-gray-400">
            Tipaza, Algeria
          </p>
        </div>

        <div>
          <h4 className="text-[#C9A14A] font-semibold">Working Hours</h4>
          <p className="text-gray-400">
            Mon – Sat: 10:00 – 20:00 <br />
            Sunday: Closed
          </p>
        </div>

        <a
          href="https://www.google.com/maps?q=36.6903,2.8806"
          target="_blank"
          className="inline-block mt-4 border border-[#C9A14A] text-[#C9A14A] px-5 py-2 rounded-full hover:bg-[#C9A14A] hover:text-black transition"
        >
          Open in Google Maps
        </a>
      </div>

    </div>
  </div>
</section>
      {/* FOOTER */}
      <footer className="border-t border-white/10 text-center py-6 text-sm text-gray-500">
        © {new Date().getFullYear()} Barber Studio. All rights reserved.
      </footer>

      {/* FLOATING BUTTON */}
      <a
        href="https://wa.me/213000000000"
        className="fixed bottom-6 right-6 bg-[#C9A14A] text-black px-6 py-3 rounded-full shadow-lg font-medium hover:scale-105 transition"
      >
        Book
      </a>

    </main>
  );
}