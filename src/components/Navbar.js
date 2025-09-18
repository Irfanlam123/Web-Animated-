import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(null);
  const navbarRef = useRef(null);

  const navItems = [
    { name: "Home", href: "#home" },
    {
      name: "Pages",
      dropdown: [
        { name: "Features", href: "#features" },
        { name: "Pricing", href: "#pricing" },
      ],
    },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
  ];

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navbarRef.current && !navbarRef.current.contains(event.target)) {
        setIsMobileMenuOpen(false);
        setMobileDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Close dropdowns when scrolling
  useEffect(() => {
    const handleScroll = () => {
      setActiveDropdown(null);
      setMobileDropdown(null);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <motion.nav
        ref={navbarRef}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-4 left-4 right-4 z-50 rounded-full"
      >
        {/* Electric Border Wrapper */}
        <div className="relative rounded-full p-[2px] bg-gradient-to-r from-blue-400 via-purple-500 to-pink-400 animate-electric-border shadow-[0_0_10px_rgba(0,102,204,0.5)]">
          <div className="rounded-full bg-white shadow-md py-1.5 overflow-visible">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-14">
                {/* Logo */}
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-shrink-0"
                >
                  <a href="#home" className="flex items-center">
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.2, duration: 0.5 }}
                      className="w-9 h-9 rounded-full bg-gradient-to-br from-[#0066CC] to-white flex items-center justify-center shadow-md mr-3"
                    >
                      <svg
                        className="w-5 h-5 text-white"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12 22C17.5228 22 22 17.5228 22 12C22 
                          6.47715 17.5228 2 12 2C6.47715 2 2 
                          6.47715 2 12C2 17.5228 6.47715 22 12 
                          22Z"
                          stroke="currentColor"
                          strokeWidth="2"
                        />
                        <path
                          d="M12 15C13.6569 15 15 13.6569 15 
                          12C15 10.3431 13.6569 9 12 9C10.3431 
                          9 9 10.3431 9 12C9 13.6569 10.3431 
                          15 12 15Z"
                          stroke="currentColor"
                          strokeWidth="2"
                        />
                      </svg>
                    </motion.div>
                    <span className="text-lg font-semibold tracking-tight text-gray-900">
                      Vision<span className="font-light">OS</span>
                    </span>
                  </a>
                </motion.div>

                {/* Desktop Navigation */}
                <div className="hidden md:block">
                  <div className="ml-6 flex items-baseline space-x-2 relative">
                    {navItems.map((item, index) =>
                      item.dropdown ? (
                        <div
                          key={item.name}
                          className="relative"
                          onMouseEnter={() => setActiveDropdown(item.name)}
                          onMouseLeave={() => setActiveDropdown(null)}
                        >
                          <motion.button
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 + 0.3, duration: 0.5 }}
                            whileHover={{ y: -2 }}
                            className="relative px-3 py-1.5 rounded-lg text-sm font-medium text-gray-700 hover:text-black transition-all duration-300 z-10"
                          >
                            {item.name} ▾
                          </motion.button>

                          {/* Dropdown */}
                          <AnimatePresence>
                            {activeDropdown === item.name && (
                              <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.2 }}
                                className="absolute top-full left-0 mt-2 w-40 rounded-lg shadow-lg bg-white border border-gray-100 z-50"
                              >
                                <ul className="py-2">
                                  {item.dropdown.map((subItem) => (
                                    <li key={subItem.name}>
                                      <a
                                        href={subItem.href}
                                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                      >
                                        {subItem.name}
                                      </a>
                                    </li>
                                  ))}
                                </ul>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <motion.a
                          key={item.name}
                          href={item.href}
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 + 0.3, duration: 0.5 }}
                          whileHover={{ y: -2 }}
                          className="relative px-3 py-1.5 rounded-lg text-sm font-medium text-gray-700 hover:text-black transition-all duration-300 z-10"
                        >
                          {item.name}
                        </motion.a>
                      )
                    )}
                  </div>
                </div>

                {/* Desktop CTA Button */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                  className="hidden md:block"
                >
                  <motion.button
                    whileHover={{
                      scale: 1.05,
                      boxShadow: "0 0 15px rgba(0,102,204,0.6)",
                    }}
                    whileTap={{ scale: 0.98 }}
                    className="relative overflow-hidden bg-gradient-to-r from-[#014c96] to-white text-black px-5 py-1.5 rounded-full font-medium transition-all duration-300 group shadow-lg"
                  >
                    <span className="relative z-10">Get Started</span>
                  </motion.button>
                </motion.div>

                {/* Mobile Menu Button */}
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {isMobileMenuOpen ? (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    )}
                  </svg>
                </motion.button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
          )}
        </AnimatePresence>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-50 md:hidden"
            >
              <div className="p-6 h-full overflow-y-auto">
                {/* Close Button */}
                <div className="flex justify-end mb-8">
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 rounded-lg text-gray-700 hover:bg-gray-100"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                {/* Mobile Navigation Items */}
                <nav className="space-y-4">
                  {navItems.map((item) => (
                    <div key={item.name} className="border-b border-gray-100 pb-4">
                      {item.dropdown ? (
                        <div>
                          <button
                            onClick={() => setMobileDropdown(mobileDropdown === item.name ? null : item.name)}
                            className="flex items-center justify-between w-full text-left text-lg font-medium text-gray-900 py-2"
                          >
                            {item.name}
                            <svg
                              className={`w-4 h-4 transition-transform ${
                                mobileDropdown === item.name ? "rotate-180" : ""
                              }`}
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </button>
                          
                          <AnimatePresence>
                            {mobileDropdown === item.name && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="pl-4 mt-2 space-y-2"
                              >
                                {item.dropdown.map((subItem) => (
                                  <a
                                    key={subItem.name}
                                    href={subItem.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="block py-2 text-gray-600 hover:text-gray-900"
                                  >
                                    {subItem.name}
                                  </a>
                                ))}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <a
                          href={item.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="block text-lg font-medium text-gray-900 py-2 hover:text-blue-600"
                        >
                          {item.name}
                        </a>
                      )}
                    </div>
                  ))}
                </nav>

                {/* Mobile CTA Button */}
                <div className="mt-8 pt-6 border-t border-gray-100">
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full bg-gradient-to-r from-[#0066CC] to-[#004C99] text-white py-3 rounded-lg font-medium shadow-md"
                  >
                    Get Started
                  </motion.button>
                </div>

                {/* Additional Mobile Menu Items */}
                <div className="mt-8 space-y-2">
                  <a href="#" className="block text-gray-600 hover:text-gray-900 py-2">
                    Documentation
                  </a>
                  <a href="#" className="block text-gray-600 hover:text-gray-900 py-2">
                    Support
                  </a>
                  <a href="#" className="block text-gray-600 hover:text-gray-900 py-2">
                    Sign In
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Electric Border Animation Keyframes */}
      <style>
        {`
          @keyframes electric-border {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          .animate-electric-border {
            background-size: 200% 200%;
            animation: electric-border 3s linear infinite;
            box-shadow: 0 0 15px rgba(0,102,204,0.5), 0 0 25px rgba(102,0,204,0.3);
          }
        `}
      </style>
    </>
  );
};

export default Navbar;