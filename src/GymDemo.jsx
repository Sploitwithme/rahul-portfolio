function GymDemo() {
  return (
    <div className="font-sans bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 transition duration-300">

      {/* HERO */}
      <section
        className="relative text-white text-center py-24 sm:py-32 px-4 sm:px-6 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b')",
        }}
      >
        <div className="bg-black/70 absolute inset-0"></div>

        <div className="relative z-10 max-w-3xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            PowerZone Fitness
          </h1>
          <p className="text-base sm:text-lg mb-8">
            Transform Your Body in Just 90 Days
          </p>
          <a
            href="#membership"
            className="bg-red-600 px-6 sm:px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition"
          >
            Start Free Trial
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 max-w-5xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6">Why Choose Us</h2>
        <p className="text-gray-600 dark:text-gray-300 text-lg">
          Certified trainers, modern equipment, personalized workout plans,
          and proven transformation results.
        </p>
      </section>

      {/* MEMBERSHIP */}
      <section
        id="membership"
        className="bg-gray-100 dark:bg-gray-800 py-16 sm:py-20 px-4 sm:px-6"
      >
        <h2 className="text-3xl font-bold text-center mb-12">
          Membership Plans
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">

          <div className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow text-center">
            <h3 className="text-xl font-semibold mb-4">Basic</h3>
            <p className="text-3xl font-bold mb-4">₹999 / month</p>
            <p>Access to gym equipment</p>
          </div>

          <div className="bg-red-600 text-white p-6 rounded-xl shadow text-center scale-105">
            <h3 className="text-xl font-semibold mb-4">Pro</h3>
            <p className="text-3xl font-bold mb-4">₹1499 / month</p>
            <p>Trainer Guidance + Diet Plan</p>
          </div>

          <div className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow text-center">
            <h3 className="text-xl font-semibold mb-4">Elite</h3>
            <p className="text-3xl font-bold mb-4">₹1999 / month</p>
            <p>Personal Training Included</p>
          </div>

        </div>
      </section>

      {/* TRAINERS */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">
          Meet Our Trainers
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          <div className="bg-white dark:bg-gray-700 rounded-xl shadow overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1605296867304-46d5465a13f1"
              alt="Trainer"
              className="h-56 w-full object-cover"
            />
            <div className="p-6 text-center">
              <h3 className="font-semibold text-xl">Rahul Singh</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Certified Strength Coach
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-700 rounded-xl shadow overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1594737625785-cf3f7f0b0b4f"
              alt="Trainer"
              className="h-56 w-full object-cover"
            />
            <div className="p-6 text-center">
              <h3 className="font-semibold text-xl">Aman Verma</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Fat Loss Specialist
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-700 rounded-xl shadow overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1599058917212-d750089bc07e"
              alt="Trainer"
              className="h-56 w-full object-cover"
            />
            <div className="p-6 text-center">
              <h3 className="font-semibold text-xl">Neha Sharma</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Yoga & Flexibility Trainer
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-400 py-6 text-center">
        © 2026 PowerZone Fitness. All Rights Reserved.
      </footer>

    </div>
  );
}

export default GymDemo;