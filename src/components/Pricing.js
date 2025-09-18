import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const Pricing = () => {
  const [isAnnual, setIsAnnual] = useState(false);
  const [activeIndex, setActiveIndex] = useState(1);
  const [autoScrollEnabled, setAutoScrollEnabled] = useState(true);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const scrollInterval = useRef(null);
  const timeoutRef = useRef(null);

  const plans = [
    {
      name: "Starter",
      price: { monthly: 29, annual: 24 },
      description: "Perfect for individuals getting started",
      features: [
        "Basic features included",
        "Email support",
        "5GB storage",
        "Mobile app access",
        "Basic analytics",
      ],
      popular: false,
      color: "from-[#0066CC] to-[#F5F5F7]",
      icon: "🚀",
    },
    {
      name: "Professional",
      price: { monthly: 79, annual: 65 },
      description: "Best for growing businesses",
      features: [
        "All Starter features",
        "Priority support",
        "50GB storage",
        "Advanced analytics",
        "Team collaboration",
        "API access",
        "Custom integrations",
      ],
      popular: true,
      color: "from-[#0066CC] to-[#F5F5F7]",
      icon: "⭐",
    },
    {
      name: "Enterprise",
      price: { monthly: 199, annual: 165 },
      description: "For large organizations",
      features: [
        "All Professional features",
        "24/7 phone support",
        "Unlimited storage",
        "Advanced security",
        "Custom deployment",
        "Dedicated account manager",
        "SLA guarantee",
      ],
      popular: false,
      color: "from-[#0066CC] to-[#F5F5F7]",
      icon: "👑",
    },
  ];

  // Auto-scroll
  useEffect(() => {
    if (autoScrollEnabled && inView) {
      scrollInterval.current = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % plans.length);
      }, 4000);
    }
    return () => {
      if (scrollInterval.current) clearInterval(scrollInterval.current);
    };
  }, [autoScrollEnabled, inView, plans.length]);

  // Pause when user interacts
  const handleMouseEnter = () => {
    setAutoScrollEnabled(false);
    if (scrollInterval.current) clearInterval(scrollInterval.current);
  };

  const handleMouseLeave = () => {
    setAutoScrollEnabled(true);
  };

  const goToPlan = (index) => {
    setActiveIndex(index);
    setAutoScrollEnabled(false);

    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    timeoutRef.current = setTimeout(() => {
      setAutoScrollEnabled(true);
    }, 10000);
  };

  return (
    <section
      id="pricing"
      className="py-20 bg-gradient-to-br from-[#F5F5F7] to-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block bg-gradient-to-r from-[#0066CC] to-[#004C99] text-white px-4 py-2 rounded-full text-sm font-medium mb-4 shadow-md shadow-blue-500/20"
          >
            💰 Transparent Pricing
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-4xl lg:text-5xl font-bold text-[#1D1D1F] mb-6"
          >
            Choose Your{" "}
            <span className="bg-gradient-to-r from-[#0066CC] to-[#004C99] bg-clip-text text-transparent">
              Perfect Plan
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-xl text-[#1D1D1F] opacity-80 max-w-3xl mx-auto mb-8"
          >
            Flexible pricing options to fit your needs. Switch or cancel anytime.
          </motion.p>

          {/* Billing Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex items-center justify-center space-x-4 mb-12 bg-white p-2 rounded-full shadow-sm inline-flex"
          >
            <span
              className={`text-lg font-medium px-4 py-2 rounded-full transition-colors ${
                !isAnnual
                  ? "bg-gradient-to-r from-[#0066CC] to-[#004C99] text-white shadow-md"
                  : "text-[#1D1D1F] opacity-70"
              }`}
            >
              Monthly
            </span>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsAnnual(!isAnnual)}
              className="relative inline-flex h-10 w-16 items-center rounded-full bg-gradient-to-r from-[#0066CC] to-[#004C99] p-1"
            >
              <motion.span
                animate={{ x: isAnnual ? 26 : 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className="inline-block h-6 w-6 rounded-full bg-white shadow-lg"
              />
            </motion.button>

            <span
              className={`text-lg font-medium px-4 py-2 rounded-full transition-colors ${
                isAnnual
                  ? "bg-gradient-to-r from-[#0066CC] to-[#004C99] text-white shadow-md"
                  : "text-[#1D1D1F] opacity-70"
              }`}
            >
              Annual
            </span>

            {isAnnual && (
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium"
              >
                Save 20%
              </motion.span>
            )}
          </motion.div>
        </motion.div>

        {/* Cards Carousel */}
        <div
          className="relative flex flex-col items-center justify-center mb-12"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {/* Cards */}
          <div className="relative w-full max-w-6xl flex items-center justify-center h-[650px] md:h-[600px]">
            {plans.map((plan, i) => {
              const position = i - activeIndex;
              const abs = Math.abs(position);

              return (
                <motion.div
                  key={plan.name}
                  animate={{
                    scale: position === 0 ? 1 : 0.85,
                    x: position * 320,
                    opacity: abs > 1 ? 0 : 1,
                    filter: `blur(${abs * 2}px)`,
                    zIndex: plans.length - abs,
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  className={`absolute bg-white rounded-3xl p-8 shadow-xl border border-[#F5F5F7] ${
                    plan.popular ? "ring-2 ring-[#0066CC] ring-opacity-50" : ""
                  }`}
                  style={{ width: "380px", cursor: position ? "pointer" : "default" }}
                  onClick={() => position !== 0 && goToPlan(i)}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <span className="bg-gradient-to-r from-[#0066CC] to-[#004C99] text-white px-6 py-1 rounded-full text-xs font-bold shadow-md">
                        MOST POPULAR
                      </span>
                    </div>
                  )}

                  {/* Header */}
                  <div className="text-center mb-8">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className={`w-20 h-20 rounded-2xl bg-gradient-to-r ${plan.color} flex items-center justify-center text-3xl mx-auto mb-4 shadow-lg`}
                    >
                      {plan.icon}
                    </motion.div>
                    <h3 className="text-2xl font-bold text-[#1D1D1F]">{plan.name}</h3>
                    <p className="text-[#1D1D1F] opacity-70 mb-6">{plan.description}</p>
                    <div className="mb-6">
                      <motion.div
                        key={isAnnual ? "annual" : "monthly"}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3 }}
                        className="flex items-baseline justify-center"
                      >
                        <span className="text-5xl font-bold text-[#0066CC]">
                          ${isAnnual ? plan.price.annual : plan.price.monthly}
                        </span>
                        <span className="ml-2 text-[#1D1D1F] opacity-70">
                          /{isAnnual ? "year" : "month"}
                        </span>
                      </motion.div>
                      {isAnnual && (
                        <p className="text-sm text-green-600 font-medium mt-2">
                          Save ${(plan.price.monthly * 12 - plan.price.annual * 12).toFixed(0)} per year
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Features */}
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, index) => (
                      <motion.li
                        key={feature}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="flex items-center text-[#1D1D1F] opacity-80"
                      >
                        <span className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-xs font-bold mr-3 flex-shrink-0">
                          ✓
                        </span>
                        {feature}
                      </motion.li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <motion.button
                    whileHover={{
                      scale: 1.02,
                      boxShadow: "0 10px 25px rgba(0, 102, 204, 0.3)",
                    }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full py-4 rounded-xl font-semibold text-lg transition-all ${
                      plan.popular
                        ? "bg-gradient-to-r from-[#0066CC] to-[#004C99] text-white shadow-md"
                        : "bg-[#F5F5F7] text-[#0066CC] hover:bg-[#0066CC] hover:text-white border border-[#F5F5F7]"
                    } ${position !== 0 ? "opacity-70" : ""}`}
                  >
                    {plan.popular ? "Get Started" : "Choose Plan"}
                  </motion.button>
                </motion.div>
              );
            })}
          </div>

          {/* Dots below cards */}
          <div className="flex space-x-3 mt-8 z-20">
            {plans.map((plan, i) => (
              <motion.button
                key={plan.name}
                onClick={() => goToPlan(i)}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                className={`w-3 h-3 rounded-full transition-all ${
                  i === activeIndex ? "bg-[#0066CC] scale-125" : "bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>

          {/* Arrows */}
          <motion.button
            whileHover={{ scale: 1.1, backgroundColor: "#0066CC", color: "white" }}
            whileTap={{ scale: 0.9 }}
            onClick={() => goToPlan((activeIndex - 1 + plans.length) % plans.length)}
            className="absolute left-4 z-10 bg-white p-3 rounded-full shadow-lg text-[#0066CC] border border-[#F5F5F7]"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1, backgroundColor: "#0066CC", color: "white" }}
            whileTap={{ scale: 0.9 }}
            onClick={() => goToPlan((activeIndex + 1) % plans.length)}
            className="absolute right-4 z-10 bg-white p-3 rounded-full shadow-lg text-[#0066CC] border border-[#F5F5F7]"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </motion.button>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="text-center mt-16 bg-gradient-to-r from-[#F5F5F7] to-white p-8 rounded-3xl border border-[#F5F5F7] shadow-sm"
        >
          <h3 className="text-2xl font-bold text-[#1D1D1F] mb-4">Need a custom solution?</h3>
          <p className="text-[#1D1D1F] opacity-80 mb-6 max-w-2xl mx-auto">
            We're here to help. Our team will work with you to create a plan that fits your specific requirements.
          </p>
          <motion.button
            whileHover={{
              scale: 1.05,
              boxShadow: "0 10px 25px rgba(0, 102, 204, 0.3)",
            }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-[#0066CC] to-[#004C99] text-white px-8 py-3 rounded-xl font-semibold shadow-md"
          >
            Contact Sales
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;
