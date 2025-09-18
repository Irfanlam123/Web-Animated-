import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Footer = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const footerLinks = {
    product: [
      { name: 'Features', href: '#features' },
      { name: 'Pricing', href: '#pricing' },
      { name: 'Documentation', href: '#' },
      { name: 'API Reference', href: '#' }
    ],
    company: [
      { name: 'About Us', href: '#' },
      { name: 'Careers', href: '#' },
      { name: 'Blog', href: '#' },
      { name: 'Partners', href: '#' }
    ],
    support: [
      { name: 'Help Center', href: '#' },
      { name: 'Contact Us', href: '#contact' },
      { name: 'Status', href: '#' },
      { name: 'Community', href: '#' }
    ]
  };

  const socialLinks = [
    { name: 'Twitter', icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
      </svg>
    ), href: '#' },
    { name: 'LinkedIn', icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ), href: '#' },
    { name: 'GitHub', icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
      </svg>
    ), href: '#' }
  ];

  // Rain drop component
  const RainDrop = ({ delay, duration, left, size }) => (
    <motion.div
      className="absolute pointer-events-none"
      initial={{ y: -50, opacity: 0 }}
      animate={{ 
        y: '100vh', 
        opacity: [0, 0.5, 0.3, 0] 
      }}
      transition={{
        duration: duration,
        delay: delay,
        repeat: Infinity,
        ease: "linear"
      }}
      style={{
        left: `${left}%`,
        width: `${size}px`,
        height: `${size * 3}px`,
        background: 'linear-gradient(to bottom, transparent, rgba(0, 102, 204, 0.3), transparent)'
      }}
    />
  );

  // Generate multiple rain drops
  const generateRainDrops = (count) => {
    const drops = [];
    for (let i = 0; i < count; i++) {
      drops.push({
        id: i,
        delay: Math.random() * 2,
        duration: 1 + Math.random() * 2,
        left: Math.random() * 100,
        size: 1 + Math.random() * 2
      });
    }
    return drops;
  };

  const rainDrops = generateRainDrops(50);

  return (
    <footer id="contact" className="bg-white border-t border-[#F5F5F7] relative overflow-hidden">
      {/* Rain Animation Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {rainDrops.map((drop) => (
          <RainDrop
            key={drop.id}
            delay={drop.delay}
            duration={drop.duration}
            left={drop.left}
            size={drop.size}
          />
        ))}
        
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/95 to-white"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Footer Content */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="py-16"
        >
          <div className="grid lg:grid-cols-4 gap-12">
            {/* Company Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-1"
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex items-center mb-6"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-[#0066CC] to-[#004C99] flex items-center justify-center text-white text-xl font-bold mr-3">
                  V
                </div>
                <span className="text-2xl font-bold text-[#1D1D1F]">
                  Vision<span className="font-light">OS</span>
                </span>
              </motion.div>
              
              <p className="text-[#1D1D1F] opacity-70 mb-6 leading-relaxed text-sm">
                Building the future of technology with innovative solutions that empower 
                businesses to achieve their goals.
              </p>

              {/* Social Links */}
              <div className="flex space-x-3">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                    transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                    whileHover={{ scale: 1.15, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 bg-[#F5F5F7] rounded-lg flex items-center justify-center text-[#0066CC] hover:bg-[#0066CC] hover:text-white transition-all duration-300"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Footer Links */}
            {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 10 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ duration: 0.6, delay: 0.3 + categoryIndex * 0.1 }}
                className="space-y-4"
              >
                <h3 className="text-sm font-semibold text-[#1D1D1F] uppercase tracking-wider">
                  {category}
                </h3>
                <ul className="space-y-3">
                  {links.map((link, linkIndex) => (
                    <motion.li
                      key={link.name}
                      initial={{ opacity: 0, x: -10 }}
                      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                      transition={{ 
                        duration: 0.4, 
                        delay: 0.5 + categoryIndex * 0.1 + linkIndex * 0.05 
                      }}
                    >
                      <motion.a
                        href={link.href}
                        whileHover={{ x: 3, color: '#0066CC' }}
                        className="text-[#1D1D1F] opacity-70 hover:opacity-100 text-sm transition-all duration-300"
                      >
                        {link.name}
                      </motion.a>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Newsletter Signup */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="border-t border-[#F5F5F7] py-12 relative"
        >
          {/* Rain effect overlay for newsletter section */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {generateRainDrops(20).map((drop) => (
              <RainDrop
                key={`newsletter-${drop.id}`}
                delay={drop.delay}
                duration={drop.duration * 1.5}
                left={drop.left}
                size={drop.size * 0.7}
              />
            ))}
          </div>
          
          <div className="max-w-2xl mx-auto text-center relative z-10">
            <h3 className="text-xl font-semibold text-[#1D1D1F] mb-4">
              Stay Updated
            </h3>
            <p className="text-[#1D1D1F] opacity-70 mb-6 text-sm">
              Get the latest updates and exclusive offers delivered to your inbox.
            </p>
            
            <motion.div
              whileHover={{ scale: 1.01 }}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-xl bg-white border border-[#F5F5F7] text-[#1D1D1F] placeholder-[#1D1D1F] placeholder-opacity-50 focus:outline-none focus:border-[#0066CC] transition-all duration-300 text-sm shadow-sm"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-[#0066CC] to-[#004C99] text-white px-6 py-3 rounded-xl font-medium text-sm hover:shadow-lg transition-all duration-300 shadow-md"
              >
                Subscribe
              </motion.button>
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="border-t border-[#F5F5F7] py-8 relative"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <motion.p
              whileHover={{ scale: 1.02 }}
              className="text-[#1D1D1F] opacity-70 text-sm"
            >
              © 2024 VisionOS. All rights reserved.
            </motion.p>
            
            <div className="flex items-center space-x-6">
              <motion.a
                href="#"
                whileHover={{ scale: 1.05, color: '#0066CC' }}
                className="text-[#1D1D1F] opacity-70 hover:opacity-100 text-sm transition-all duration-300"
              >
                Privacy
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.05, color: '#0066CC' }}
                className="text-[#1D1D1F] opacity-70 hover:opacity-100 text-sm transition-all duration-300"
              >
                Terms
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.05, color: '#0066CC' }}
                className="text-[#1D1D1F] opacity-70 hover:opacity-100 text-sm transition-all duration-300"
              >
                Cookies
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Back to Top Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 right-6 w-10 h-10 bg-gradient-to-r from-[#0066CC] to-[#004C99] text-white rounded-lg shadow-md flex items-center justify-center hover:shadow-lg transition-all duration-300 z-50"
        aria-label="Back to top"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </motion.button>
    </footer>
  );
};

export default Footer;