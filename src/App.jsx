import {
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";
import GymDemo from "./GymDemo";
import CoachingDemo from "./CoachingDemo";
import SalonDemo from "./SalonDemo";
import RestaurantDemo from "./RestaurantDemo";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { useRef, useState, useEffect } from "react";

/* ================= DARK MODE TOGGLE ================= */

function DarkToggle({ dark, setDark }) {
  return (
    <button
      onClick={() => setDark(!dark)}
      className="px-4 py-2 rounded-lg border dark:border-gray-600 transition"
    >
      {dark ? "☀ Light" : "🌙 Dark"}
    </button>
  );
}

/* ================= PREMIUM CARD ================= */

function PremiumCard({ children, className = "" }) {
  const ref = useRef(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(y, { stiffness: 150, damping: 20 });
  const rotateY = useSpring(x, { stiffness: 150, damping: 20 });

  function handleMouseMove(e) {
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const strength = window.innerWidth > 768 ? 15 : 0;

    x.set(((mouseX - width / 2) / width) * strength);
    y.set(-((mouseY - height / 2) / height) * strength);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY }}
      className={`relative rounded-2xl p-6 shadow-xl transition-all duration-300 ${className}`}
    >
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 blur-xl opacity-0 hover:opacity-100 transition duration-500"></div>
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

/* ================= PORTFOLIO ================= */

function Portfolio() {
  const [dark, setDark] = useState(false);

  /* Load theme on first render */
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      setDark(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  /* Apply theme whenever changed */
  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  return (
    <div className="font-sans bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100 transition duration-300 min-h-screen">

      {/* NAVBAR */}
      <nav className="fixed w-full bg-white dark:bg-gray-800 shadow-md z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">
            Grow<span className="text-blue-600">Web</span>
          </h1>

          <div className="flex items-center gap-4">
            <DarkToggle dark={dark} setDark={setDark} />

            <a
              href="#contact"
              className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Get Free Demo
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white pt-32 pb-24 px-4 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6"
        >
          I Build Websites That Bring Local Businesses More Customers
        </motion.h1>

        <p className="mb-8 max-w-2xl mx-auto">
          We Build Your Professional Online Presence in Just 48 Hours.
        </p>

        <a
          href="#projects"
          className="bg-white text-blue-700 px-6 py-3 rounded-full font-semibold shadow-lg hover:scale-105 transition"
        >
          View Demo Projects
        </a>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="bg-gray-100 dark:bg-gray-800 py-16 px-4"
      >
        <h2 className="text-3xl font-bold text-center mb-12">
          Demo Projects
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">

          {[
            { name: "Gym", link: "/gym" },
            { name: "Coaching", link: "/coaching" },
            { name: "Salon", link: "/salon" },
            { name: "Restaurant", link: "/restaurant" },
          ].map((item) => (
            <div
              key={item.name}
              className="bg-white dark:bg-gray-700 rounded-2xl p-6 shadow hover:shadow-2xl transition"
            >
              <h3 className="text-xl font-semibold mb-4">
                {item.name} Website
              </h3>

              <Link
                to={item.link}
                className="text-blue-600 font-semibold hover:underline"
              >
                View Demo →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* PACKAGES */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">
          Packages
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          <PremiumCard className="bg-white dark:bg-gray-800">
            <h3 className="text-xl font-semibold mb-4">
              Starter – ₹2,000
            </h3>
            <p>1-Page Website</p>
            <p>WhatsApp Button</p>
            <p>Mobile Responsive</p>
          </PremiumCard>

          <PremiumCard className="bg-blue-600 text-white">
            <h3 className="text-xl font-semibold mb-4">
              Growth – ₹2,500
            </h3>
            <p>Everything in Starter</p>
            <p>Google Maps</p>
            <p>Basic SEO</p>
          </PremiumCard>

          <PremiumCard className="bg-white dark:bg-gray-800">
            <h3 className="text-xl font-semibold mb-4">
              Premium – ₹3,500
            </h3>
            <p>Everything in Growth</p>
            <p>Lead Form</p>
            <p>1 Month Support</p>
          </PremiumCard>

        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="bg-black text-white py-16 text-center"
      >
        <h2 className="text-3xl font-bold mb-6">
          Let’s Build Your Website in 48 Hours
        </h2>

        <p className="mb-2">📞 +91-9172946146</p>
        <p className="mb-6">📧 rahulhiwae720@gmail.com</p>

        <a
          href="https://wa.me/919172946146"
          className="bg-green-500 px-8 py-3 rounded-full font-semibold hover:bg-green-600 transition"
        >
          Message on WhatsApp
        </a>
      </section>

      <footer className="bg-gray-900 text-gray-400 py-6 text-center">
        © 2026 GrowWeb. All Rights Reserved.
      </footer>

    </div>
  );
}

/* ================= ROUTING ================= */

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Portfolio />} />
        <Route path="/gym" element={<GymDemo />} />
        <Route path="/coaching" element={<CoachingDemo />} />
        <Route path="/salon" element={<SalonDemo />} />
        <Route path="/restaurant" element={<RestaurantDemo />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return <AnimatedRoutes />;
}

export default App;