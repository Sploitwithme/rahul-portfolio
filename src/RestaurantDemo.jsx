import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

function RestaurantDemo() {
  const [active, setActive] = useState("pizza");
  const [cartItems, setCartItems] = useState([]);
  const [addedItem, setAddedItem] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const menu = {
    pizza: [
      { name: "Cheese Burst Pizza", price: 299 },
      { name: "Veg Supreme Pizza", price: 349 },
      { name: "Farmhouse Delight", price: 379 },
    ],
    burger: [
      { name: "Classic Beef Burger", price: 249 },
      { name: "Chicken Crispy Burger", price: 269 },
      { name: "Veggie Burger", price: 199 },
    ],
    drinks: [
      { name: "Cold Coffee", price: 129 },
      { name: "Mojito", price: 149 },
      { name: "Fresh Lime Soda", price: 99 },
    ],
  };

  /* ADD ITEM */
  const addToCart = (food) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.name === food.name);
      if (existing) {
        return prev.map((item) =>
          item.name === food.name
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...food, quantity: 1 }];
    });

    setAddedItem(food.name);
    setTimeout(() => setAddedItem(null), 1500);
  };

  /* INCREASE */
  const increaseQty = (name) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.name === name
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  /* DECREASE */
  const decreaseQty = (name) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.name === name
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="font-sans bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 transition duration-300">

      {/* FLOATING CART */}
      <div
        className="fixed top-6 right-6 z-50 cursor-pointer"
        onClick={() => setIsCartOpen(true)}
      >
        <div className="relative">
          <div className="bg-red-600 text-white p-3 rounded-full shadow-lg text-lg">
            🛒
          </div>

          {cartItems.length > 0 && (
            <motion.span
              key={cartItems.length}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-2 -right-2 bg-black text-white text-xs px-2 py-1 rounded-full"
            >
              {cartItems.length}
            </motion.span>
          )}
        </div>
      </div>

      {/* ADD POPUP */}
      <AnimatePresence>
        {addedItem && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 right-6 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50"
          >
            {addedItem} added to cart!
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO */}
      <section
        className="relative text-white text-center py-24 px-4 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836')",
        }}
      >
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="relative z-10">
          <h1 className="text-4xl font-bold mb-6">UrbanBite Café</h1>
          <p className="mb-8">Delicious Food • Cozy Ambience • Fast Delivery</p>
          <a
            href="#menu"
            className="bg-red-600 px-6 py-3 rounded-full font-semibold hover:bg-red-700 transition"
          >
            View Menu
          </a>
        </div>
      </section>

      {/* MENU */}
      <section id="menu" className="bg-gray-100 dark:bg-gray-800 py-16 px-4">
        <h2 className="text-3xl font-bold text-center mb-12">
          Our Online Menu
        </h2>

        <div className="max-w-4xl mx-auto">

          {/* CATEGORY */}
          <div className="flex justify-center gap-4 mb-10 flex-wrap">
            {["pizza", "burger", "drinks"].map((item) => (
              <button
                key={item}
                onClick={() => setActive(item)}
                className={`px-6 py-2 rounded-full font-semibold transition ${
                  active === item
                    ? "bg-red-600 text-white"
                    : "bg-white dark:bg-gray-700 shadow"
                }`}
              >
                {item.toUpperCase()}
              </button>
            ))}
          </div>

          {/* ITEMS */}
          <div className="grid sm:grid-cols-2 gap-6">
            {menu[active].map((food, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow-lg flex justify-between items-center"
              >
                <div>
                  <p className="font-semibold">{food.name}</p>
                  <p className="text-red-600 font-bold">₹{food.price}</p>
                </div>

                <button
                  onClick={() => addToCart(food)}
                  className="bg-red-600 text-white px-4 py-2 rounded-full hover:bg-red-700 transition"
                >
                  Add
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CART SIDEBAR */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/50 z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
            />

            <motion.div
              className="fixed right-0 top-0 h-full w-80 bg-white dark:bg-gray-800 z-50 shadow-xl p-6 overflow-y-auto"
              initial={{ x: 300 }}
              animate={{ x: 0 }}
              exit={{ x: 300 }}
            >
              <h2 className="text-xl font-bold mb-6">Your Cart</h2>

              {cartItems.length === 0 ? (
                <p>Your cart is empty.</p>
              ) : (
                <>
                  {cartItems.map((item, index) => (
                    <div
                      key={index}
                      className="mb-4 border-b pb-3"
                    >
                      <div className="flex justify-between">
                        <p>{item.name}</p>
                        <p>₹{item.price * item.quantity}</p>
                      </div>

                      <div className="flex items-center gap-3 mt-2">
                        <button
                          onClick={() => decreaseQty(item.name)}
                          className="bg-gray-300 dark:bg-gray-600 px-3 rounded"
                        >
                          -
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          onClick={() => increaseQty(item.name)}
                          className="bg-gray-300 dark:bg-gray-600 px-3 rounded"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}

                  <div className="mt-6 font-bold text-lg">
                    Total: ₹{totalPrice}
                  </div>

                  <button
                    className="bg-red-600 text-white w-full py-2 rounded-full mt-4"
                    onClick={() => {
                      setCartItems([]);
                      setIsCartOpen(false);
                    }}
                  >
                    Checkout
                  </button>
                </>
              )}

              <button
                onClick={() => setIsCartOpen(false)}
                className="mt-6 text-sm text-gray-500 hover:underline"
              >
                Close
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <footer className="bg-gray-900 text-gray-400 py-6 text-center">
        © 2026 UrbanBite Café. All Rights Reserved.
      </footer>
    </div>
  );
}

export default RestaurantDemo;