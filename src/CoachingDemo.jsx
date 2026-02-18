function CoachingDemo() {
  return (
    <div className="font-sans bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 transition duration-300">

      {/* HERO */}
      <section
        className="relative text-white text-center py-24 sm:py-32 px-4 sm:px-6 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1')",
        }}
      >
        <div className="absolute inset-0 bg-blue-900/80"></div>

        <div className="relative z-10 max-w-3xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            BrightFuture Academy
          </h1>
          <p className="text-base sm:text-lg mb-8">
            Proven Strategy for 90%+ Board Results
          </p>
          <a
            href="#contact"
            className="bg-yellow-400 text-black px-6 sm:px-8 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition"
          >
            Book Free Demo Class
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 max-w-5xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6">Why Choose Us</h2>
        <p className="text-gray-600 dark:text-gray-300 text-lg">
          Small batch sizes, experienced faculty, regular tests, and personalized
          attention to ensure student success.
        </p>
      </section>

      {/* COURSES */}
      <section className="bg-gray-100 dark:bg-gray-800 py-16 sm:py-20 px-4 sm:px-6">
        <h2 className="text-3xl font-bold text-center mb-12">
          Courses Offered
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">

          <div className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow text-center">
            <h3 className="text-xl font-semibold mb-4">
              8th – 10th Foundation
            </h3>
            <p>Strong academic base for board exams</p>
          </div>

          <div className="bg-blue-600 text-white p-6 rounded-xl shadow text-center scale-105">
            <h3 className="text-xl font-semibold mb-4">
              11th – 12th Science
            </h3>
            <p>Focused preparation with expert guidance</p>
          </div>

          <div className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow text-center">
            <h3 className="text-xl font-semibold mb-4">
              Competitive Exams
            </h3>
            <p>NEET, JEE & other entrance preparation</p>
          </div>

        </div>
      </section>

      {/* FACULTY */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">
          Meet Our Faculty
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          <div className="bg-white dark:bg-gray-700 rounded-xl shadow overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1577896851231-70ef18881754"
              alt="Teacher"
              className="h-56 w-full object-cover"
            />
            <div className="p-6 text-center">
              <h3 className="font-semibold text-xl">Mr. Sharma</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Mathematics Expert (10+ years)
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-700 rounded-xl shadow overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1603570419983-6b83d63c1a8b"
              alt="Teacher"
              className="h-56 w-full object-cover"
            />
            <div className="p-6 text-center">
              <h3 className="font-semibold text-xl">Mrs. Patel</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Science Specialist
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-700 rounded-xl shadow overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1544717305-2782549b5136"
              alt="Teacher"
              className="h-56 w-full object-cover"
            />
            <div className="p-6 text-center">
              <h3 className="font-semibold text-xl">Mr. Khan</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Physics & Competitive Exams
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* RESULTS */}
      <section className="bg-blue-900 text-white py-16 sm:py-20 text-center px-4">
        <h2 className="text-3xl font-bold mb-6">
          95% Students Scored Above 80%
        </h2>
        <p className="text-lg">
          Limited Seats Available – Only 25 Students Per Batch
        </p>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-16 sm:py-20 px-4 sm:px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">
          Book Your Free Demo Class Today
        </h2>

        <a
          href="https://wa.me/919876543210"
          className="bg-green-500 text-white px-6 sm:px-8 py-3 rounded-full font-semibold hover:bg-green-600 transition"
        >
          Message on WhatsApp
        </a>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-400 py-6 text-center">
        © 2026 BrightFuture Academy. All Rights Reserved.
      </footer>

    </div>
  );
}

export default CoachingDemo;