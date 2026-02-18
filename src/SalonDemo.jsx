function SalonDemo() {
  return (
    <div className="font-sans bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 transition duration-300">

      {/* HERO */}
      <section
        className="relative text-white text-center py-24 sm:py-32 px-4 sm:px-6 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9')",
        }}
      >
        <div className="absolute inset-0 bg-pink-900/70"></div>

        <div className="relative z-10 max-w-3xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            GlowUp Studio
          </h1>
          <p className="text-base sm:text-lg mb-8">
            Experience Luxury Beauty & Hair Care
          </p>
          <a
            href="#contact"
            className="bg-white text-pink-700 px-6 sm:px-8 py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
          >
            Book Appointment
          </a>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-12">Our Services</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          <div className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-3">Haircut</h3>
            <p>Professional styling & trimming</p>
          </div>

          <div className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-3">Facial</h3>
            <p>Glow & skin rejuvenation</p>
          </div>

          <div className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-3">Bridal Makeup</h3>
            <p>Premium bridal packages</p>
          </div>

          <div className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-3">Spa Therapy</h3>
            <p>Relaxing massage & therapy</p>
          </div>

        </div>
      </section>

      {/* PRICING */}
      <section className="bg-gray-100 dark:bg-gray-800 py-16 sm:py-20 px-4 sm:px-6">
        <h2 className="text-3xl font-bold text-center mb-12">Pricing</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">

          <div className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow text-center">
            <h3 className="text-xl font-semibold mb-4">Basic Package</h3>
            <p className="text-3xl font-bold mb-4">₹999</p>
            <p>Haircut + Styling</p>
          </div>

          <div className="bg-pink-600 text-white p-6 rounded-xl shadow text-center scale-105">
            <h3 className="text-xl font-semibold mb-4">Premium Package</h3>
            <p className="text-3xl font-bold mb-4">₹1999</p>
            <p>Haircut + Facial + Spa</p>
          </div>

          <div className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow text-center">
            <h3 className="text-xl font-semibold mb-4">Bridal Package</h3>
            <p className="text-3xl font-bold mb-4">₹4999</p>
            <p>Complete Bridal Makeover</p>
          </div>

        </div>
      </section>

      {/* GALLERY */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-12">Our Work</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          <img
            src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"
            alt="Salon Work"
            className="rounded-xl shadow object-cover h-64 w-full"
          />

          <img
            src="https://images.unsplash.com/photo-1595475038784-bbe439ff41e6"
            alt="Salon Work"
            className="rounded-xl shadow object-cover h-64 w-full"
          />

          <img
            src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250"
            alt="Salon Work"
            className="rounded-xl shadow object-cover h-64 w-full"
          />

        </div>
      </section>

      {/* CTA */}
      <section
        id="contact"
        className="bg-pink-700 text-white py-16 sm:py-20 text-center px-4"
      >
        <h2 className="text-3xl font-bold mb-6">
          Flat 20% Off This Week
        </h2>

        <a
          href="https://wa.me/919876543210"
          className="bg-white text-pink-700 px-6 sm:px-8 py-3 rounded-full font-semibold hover:bg-gray-200 transition"
        >
          Book via WhatsApp
        </a>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-400 py-6 text-center">
        © 2026 GlowUp Studio. All Rights Reserved.
      </footer>

    </div>
  );
}

export default SalonDemo;