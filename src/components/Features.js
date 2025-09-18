import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import classNames from "classnames"; // instead of cn
import Marquee from "react-fast-marquee"; // instead of MagicUI

// Reviews for Marquee
const reviews = [
  { name: "Jack", username: "@jack", body: "I've never seen anything like this before. It's amazing. I love it.", img: "https://avatar.vercel.sh/jack" },
  { name: "Jill", username: "@jill", body: "I don't know what to say. I'm speechless. This is amazing.", img: "https://avatar.vercel.sh/jill" },
  { name: "John", username: "@john", body: "I'm at a loss for words. This is amazing. I love it.", img: "https://avatar.vercel.sh/john" },
  { name: "Jane", username: "@jane", body: "I'm at a loss for words. This is amazing. I love it.", img: "https://avatar.vercel.sh/jane" },
  { name: "Jenny", username: "@jenny", body: "I'm at a loss for words. This is amazing. I love it.", img: "https://avatar.vercel.sh/jenny" },
  { name: "James", username: "@james", body: "I'm at a loss for words. This is amazing. I love it.", img: "https://avatar.vercel.sh/james" },
];

const firstRow = reviews.slice(0, reviews.length / 2);
const secondRow = reviews.slice(reviews.length / 2);

// Review Card Component
const ReviewCard = ({ img, name, username, body }) => (
  <figure
    className={classNames(
      "relative h-full w-64 cursor-pointer overflow-hidden rounded-xl border p-4",
      "border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05]",
      "dark:border-gray-50/[.1] dark:bg-gray-50/[.10] dark:hover:bg-gray-50/[.15]"
    )}
  >
    <div className="flex items-center gap-2">
      <img className="rounded-full" width={32} height={32} alt={name} src={img} />
      <div className="flex flex-col">
        <figcaption className="text-sm font-medium dark:text-white">{name}</figcaption>
        <p className="text-xs font-medium dark:text-white/40">{username}</p>
      </div>
    </div>
    <blockquote className="mt-2 text-sm">{body}</blockquote>
  </figure>
);

// Features Component
const Features = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  const features = [
    { icon: "⚡", title: "Lightning Fast", description: "Experience blazing-fast performance with our cutting-edge technology that delivers results in milliseconds.", color: "from-[#0066CC] to-[#1D1D1F]" },
    { icon: "🔒", title: "Secure & Private", description: "Your data is protected with enterprise-grade security and end-to-end encryption.", color: "from-[#1D1D1F] to-[#F5F5F7]" },
    { icon: "🎨", title: "Beautiful Design", description: "Sleek, modern interface designed with user experience and aesthetics in mind.", color: "from-[#0066CC] to-[#F5F5F7]" },
    { icon: "📱", title: "Mobile Ready", description: "Fully responsive design that works perfectly on all devices and screen sizes.", color: "from-[#1D1D1F] to-[#0066CC]" },
    { icon: "🚀", title: "Easy Setup", description: "Get started in minutes with our intuitive setup process and comprehensive documentation.", color: "from-[#F5F5F7] to-[#0066CC]" },
    { icon: "💎", title: "Premium Quality", description: "Built with the finest materials and attention to detail for lasting durability.", color: "from-[#0066CC] to-[#1D1D1F]" },
  ];

  return (
    <section id="features" className="relative py-24 bg-[#F5F5F7] overflow-hidden" ref={ref}>
      {/* Background Circles */}
      <motion.div animate={{ rotate: -360 }} transition={{ repeat: Infinity, duration: 90, ease: "linear" }} className="absolute w-[500px] h-[500px] bg-[#1D1D1F]/10 rounded-full -bottom-72 -right-60" />
      <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 120, ease: "linear" }} className="absolute w-[400px] h-[400px] bg-[#0066CC]/20 rounded-full top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, ease: "easeOut" }} className="text-center mb-16">
          <motion.span initial={{ opacity: 0, scale: 0.8 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }} className="inline-block bg-gradient-to-r from-[#0066CC] to-[#F5F5F7] text-black px-4 py-2 rounded-full text-sm font-medium mb-4">
            ✨ Features
          </motion.span>
          <motion.h2 initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }} className="text-4xl lg:text-5xl font-bold text-[#1D1D1F] mb-6">
            Why Choose Our{" "}
            <span className="bg-gradient-to-r from-[#0066CC] via-[#1D1D1F] to-[#F5F5F7] bg-clip-text text-transparent">Product</span>?
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }} className="text-xl text-[#1D1D1F] max-w-3xl mx-auto">
            Discover the amazing features that make our product the perfect choice for your needs.
          </motion.p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50, rotate: -2 }}
              animate={inView ? { opacity: 1, y: 0, rotate: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 + index * 0.1, ease: "easeOut" }}
              whileHover={{ y: -8, scale: 1.05, rotate: 5, transition: { duration: 0.3, ease: "easeOut" } }}
              className="group relative"
            >
              <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl border border-[#F5F5F7] transition-all duration-300 overflow-hidden relative">
                <motion.div animate={{ rotate: [0, 360] }} transition={{ repeat: Infinity, duration: 30, ease: "linear" }} className={`w-16 h-16 rounded-full bg-gradient-to-r ${feature.color} flex items-center justify-center text-3xl mb-6 shadow-md`}>
                  {feature.icon}
                </motion.div>
                <h3 className="text-xl font-bold text-[#1D1D1F] mb-4 group-hover:text-[#0066CC] transition-colors duration-300">{feature.title}</h3>
                <p className="text-[#1D1D1F] leading-relaxed">{feature.description}</p>
                <div className="absolute inset-0 bg-gradient-to-r from-[#0066CC]/5 to-[#1D1D1F]/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 1.2, ease: "easeOut" }} className="text-center mt-16">
          <motion.button whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }} whileTap={{ scale: 0.95 }} transition={{ duration: 0.3 }} className="bg-gradient-to-r from-[#0066CC] to-[#F5F5F7] text-black px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transition-all duration-300">
            Explore All Features
          </motion.button>
        </motion.div>

        {/* Reviews Marquee */}
        <div className="mt-24 relative flex w-full flex-col items-center justify-center overflow-hidden">
          <Marquee pauseOnHover gradient={false} speed={50}>
            {firstRow.map((review) => (
              <ReviewCard key={review.username} {...review} />
            ))}
          </Marquee>
          <Marquee pauseOnHover gradient={false} speed={50} direction="right">
            {secondRow.map((review) => (
              <ReviewCard key={review.username} {...review} />
            ))}
          </Marquee>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-[#F5F5F7]" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-[#F5F5F7]" />
        </div>
      </div>
    </section>
  );
};

export default Features;
