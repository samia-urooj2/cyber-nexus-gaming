'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaGamepad, 
  FaUser, 
  FaShoppingCart, 
  FaSearch, 
  FaBars, 
  FaTimes,
  FaTrophy,
  FaBroadcastTower,
  FaUsers,
  FaStore
} from 'react-icons/fa';
import { GiCrossedSwords, GiCyberEye } from 'react-icons/gi';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'NEXUS', icon: GiCrossedSwords, href: '#', isLogo: true },
    { label: 'ARENA', icon: FaTrophy, href: '#arena' },
    { label: 'STREAM', icon: FaBroadcastTower, href: '#stream' },
    { label: 'SQUAD', icon: FaUsers, href: '#squad' },
    { label: 'MARKET', icon: FaStore, href: '#market' },
    { label: 'PROFILE', icon: FaUser, href: '#profile' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-4 left-4 right-4 z-50 transition-all duration-300 ${
          isScrolled ? 'glass-effect' : ''
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Left Side - Logo */}
            <motion.div 
              className="flex items-center space-x-3"
              whileHover={{ scale: 1.05 }}
            >
              <GiCyberEye className="text-4xl neon-text text-[#00f3ff]" />
              <span className="text-2xl font-bold tracking-[0.3em] glitch" data-text="CYBERNEXUS">
                CYBERNEXUS
              </span>
            </motion.div>

            {/* Center - Navigation Items */}
            <div className="hidden lg:flex items-center space-x-1">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  className="relative px-6 py-3"
                  onMouseEnter={() => setHoveredItem(index)}
                  onMouseLeave={() => setHoveredItem(null)}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {!item.isLogo && (
                    <item.icon className="w-5 h-5 mb-1 mx-auto text-[#00f3ff]" />
                  )}
                  <span className={`text-sm font-semibold tracking-wider ${
                    hoveredItem === index ? 'neon-text text-[#00f3ff]' : 'text-gray-300'
                  }`}>
                    {item.label}
                  </span>
                  
                  {/* Hover Effect */}
                  <motion.div
                    className="absolute inset-0 border border-[#00f3ff]/30 rounded-lg"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={hoveredItem === index ? { 
                      scale: 1, 
                      opacity: 1,
                      boxShadow: '0 0 20px rgba(0, 243, 255, 0.3)'
                    } : {}}
                    transition={{ duration: 0.3 }}
                  />
                </motion.a>
              ))}
            </div>

            {/* Right Side - Actions */}
            <div className="flex items-center space-x-3">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="relative px-2 py-2 rounded-lg border border-[#ff00ff]/50 group"
              >
                <FaSearch className="w-5 h-5 text-[#ff00ff]" />
                <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#ff00ff]/0 to-[#ff00ff]/0 group-hover:from-[#ff00ff]/10 group-hover:to-[#00f3ff]/10 transition-all duration-300" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative px-6 py-3 rounded-lg overflow-hidden group"
              >
                <span className="relative z-10 font-bold tracking-wider">LOGIN</span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#00f3ff] via-[#9d00ff] to-[#ff00ff] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute inset-0 bg-black rounded-lg" />
                <div className="absolute inset-0 border border-[#00f3ff]/50 rounded-lg" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative px-6 py-3 rounded-lg bg-gradient-to-r from-[#00f3ff] to-[#9d00ff] font-bold tracking-wider flex items-center space-x-2 group"
              >
                <FaGamepad className="w-5 h-5" />
                <span>PLAY NOW</span>
                <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#00f3ff] to-[#9d00ff] blur-xl opacity-50 group-hover:opacity-70 transition-opacity duration-300" />
              </motion.button>

              <button
                className="lg:hidden text-2xl text-[#00f3ff]"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25 }}
            className="fixed inset-y-0 right-0 w-80 bg-[#0a0a0f]/95 backdrop-blur-xl z-40 lg:hidden pt-24 border-l border-[#00f3ff]/20"
          >
            <div className="flex flex-col p-8 space-y-6">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center space-x-4 text-xl py-4 px-6 rounded-lg border border-[#00f3ff]/10 hover:border-[#00f3ff]/50 hover:bg-[#00f3ff]/5 transition-all"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <item.icon className="w-6 h-6 text-[#00f3ff]" />
                  <span>{item.label}</span>
                </a>
              ))}
              
              <div className="pt-8 space-y-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  className="w-full py-4 rounded-lg bg-gradient-to-r from-[#00f3ff] to-[#9d00ff] font-bold tracking-wider"
                >
                  SIGN IN
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  className="w-full py-4 rounded-lg border-2 border-[#00f3ff] text-[#00f3ff] font-bold tracking-wider"
                >
                  SIGN UP
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}