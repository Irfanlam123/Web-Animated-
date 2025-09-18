import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { TbDeviceVisionProFilled } from "react-icons/tb";


const Hero = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section
      id="home"
      className="min-h-screen bg-white flex items-center relative overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-[#F5F5F7] to-white opacity-70"></div>
        
        {/* Keep only bottom-left blue circle */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.5, delay: 0.7 }}
          className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full bg-[#0066CC] opacity-5"
        ></motion.div>

        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03] bg-[length:50px_50px] bg-grid-pattern"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Text Content */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span className="inline-block bg-[#0066CC] text-white px-4 py-2 rounded-full text-sm font-medium mb-4 shadow-md shadow-blue-500/20">
                ✨ Introducing Vision Pro
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-5xl lg:text-6xl font-bold text-[#1D1D1F] leading-tight"
            >
              The Future of{' '}
              <span className="text-[#0066CC] relative">
                Technology
                <motion.span
                  initial={{ width: 0 }}
                  animate={inView ? { width: '100%' } : {}}
                  transition={{ duration: 1, delay: 0.8 }}
                  className="absolute bottom-2 left-0 h-2 bg-[#0066CC] opacity-20 -z-10"
                ></motion.span>
              </span>{' '}
              is Here
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-xl text-[#1D1D1F] opacity-80 leading-relaxed max-w-lg"
            >
              Experience the next generation of innovation with our cutting-edge
              product. Designed for professionals who demand excellence and
              performance.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button
                whileHover={{
                  scale: 1.05,
                  boxShadow: '0 10px 25px rgba(0, 102, 204, 0.3)',
                }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#0066CC] text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 shadow-lg relative overflow-hidden group"
              >
                <span className="relative z-10">Order Now - $299</span>
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-[#0066CC] to-[#004C99] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></motion.div>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05, borderColor: '#0066CC', color: '#0066CC' }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-[#F5F5F7] bg-white text-[#1D1D1F] px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <div className="flex items-center justify-center">
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10 7L16 12L10 17V7Z" fill="currentColor"/>
                  </svg>
                  Watch Demo
                </div>
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="grid grid-cols-3 gap-8 pt-8 border-t border-[#F5F5F7]"
            >
              {[
                { number: '10K+', label: 'Happy Customers' },
                { number: '99%', label: 'Satisfaction Rate' },
                { number: '24/7', label: 'Support' },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={
                    inView
                      ? { opacity: 1, scale: 1 }
                      : { opacity: 0, scale: 0.8 }
                  }
                  transition={{ duration: 0.5, delay: 1.1 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-2xl font-bold text-[#0066CC]">
                    {stat.number}
                  </div>
                  <div className="text-[#1D1D1F] opacity-70 text-sm mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column - Product Image/Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50, rotateY: 15 }}
            animate={inView ? { opacity: 1, x: 0, rotateY: 0 } : { opacity: 0, x: 50, rotateY: 15 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            {/* Main Product Visual */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10"
            >
              <div className="bg-gradient-to-br from-[#F5F5F7] to-white rounded-3xl p-8 shadow-2xl border border-[#F5F5F7]">
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-[#F5F5F7]">
                  <div className="w-full h-64 bg-gradient-to-br from-[#1D1D1F] to-[#2D2D2F] rounded-xl flex items-center justify-center overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
                   <motion.div
  animate={{ scale: [1, 1.05, 1] }}
  transition={{ duration: 3, repeat: Infinity }}
  className="text-[#1D1D1F] z-10"
>
  <TbDeviceVisionProFilled className="w-24 h-24 md:w-32 md:h-32" />
</motion.div>
                    
                    {/* Screen reflection effect */}
                    <motion.div 
                      animate={{ x: [-100, 300, -100] }}
                      transition={{ duration: 5, repeat: Infinity }}
                      className="absolute top-0 w-20 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12"
                    ></motion.div>
                  </div>
                  <div className="mt-6 text-center">
                    <h3 className="text-xl font-bold text-[#1D1D1F]">
                      Vision Pro
                    </h3>
                    <p className="text-[#1D1D1F] opacity-70 mt-1">Next-gen technology</p>
                    
                    <div className="mt-4 flex justify-center items-center">
                      <div className="flex space-x-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <svg key={star} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <span className="text-sm text-[#1D1D1F] opacity-70 ml-2">4.9/5</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating Elements (unchanged) */}
            <motion.div
              animate={{ y: [0, -15, 0], x: [0, 5, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 1,
              }}
              className="absolute -top-4 -right-4 bg-[#0066CC] text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg shadow-blue-500/30 z-20"
            >
              ⭐ Best Seller
            </motion.div>

            <motion.div
              animate={{ y: [0, -20, 0], x: [0, -10, 0] }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 0.5,
              }}
              className="absolute -bottom-4 -left-4 bg-white text-[#0066CC] px-4 py-2 rounded-full text-sm font-bold shadow-lg border border-[#F5F5F7] z-20"
            >
              🚀 Fast Shipping
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
      >
        <span className="text-[#1D1D1F] opacity-60 text-sm mb-2">Scroll down</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-[#0066CC] rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-1 bg-[#0066CC] rounded-full mt-2"
          ></motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
