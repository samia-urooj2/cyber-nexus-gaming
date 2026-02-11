'use client';

import { motion } from 'framer-motion';
import { FaPlay, FaChevronDown, FaFire, FaBolt, FaRocket } from 'react-icons/fa';
import { GiCrossedSwords, GiRank3, GiAbstract089 } from 'react-icons/gi';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00f3ff]/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#ff00ff]/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-[#00f3ff]/20 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-[#ff00ff]/20 rounded-full animate-spin-slow" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-[#00ff9d]/20 rounded-full animate-spin-slow reverse" />
      </div>

      <div className="container mx-auto px-4 text-center relative z-20">
        {/* Main Title with Glitch Effect */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mb-8"
        >
          <div className="inline-block mb-6 px-6 py-2 rounded-full border border-[#00f3ff]/50 bg-gradient-to-r from-[#00f3ff]/10 to-[#ff00ff]/10">
            <span className="flex items-center space-x-2 text-[#00f3ff] font-bold tracking-wider">
              <GiAbstract089 className="animate-spin-slow" />
              <span>WELCOME TO THE FUTURE OF GAMING</span>
            </span>
          </div>

          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold mb-6 leading-none">
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#00f3ff] via-[#9d00ff] to-[#ff00ff] glitch" data-text="CYBER">
              CYBER
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#ff00ff] via-[#00f3ff] to-[#00ff9d] glitch mt-4" data-text="ARENA">
              ARENA
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto font-exo tracking-wider"
          >
            WHERE VIRTUAL REALITY MEETS COMPETITIVE ESPORTS
            <span className="block text-[#00f3ff] text-sm mt-2 tracking-[0.5em]">
              ▲▼▲▼ ENTER THE MATRIX ▲▼▲▼
            </span>
          </motion.p>
        </motion.div>

        {/* Stats Counter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 max-w-4xl mx-auto"
        >
          {[
            { icon: FaFire, value: '10.5M', label: 'ACTIVE PLAYERS', color: '#ff00ff' },
            { icon: FaBolt, value: '2.1M', label: 'LIVE MATCHES', color: '#00f3ff' },
            { icon: GiCrossedSwords, value: '$50M+', label: 'PRIZE POOLS', color: '#00ff9d' },
            { icon: FaRocket, value: '240+', label: 'TOURNAMENTS', color: '#9d00ff' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 + index * 0.1, type: 'spring' }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="p-6 rounded-xl border border-[#00f3ff]/20 bg-gradient-to-b from-black/50 to-transparent backdrop-blur-sm"
            >
              <stat.icon className={`w-8 h-8 mx-auto mb-4`} style={{ color: stat.color }} />
              <div className="text-3xl font-bold mb-2 neon-text" style={{ color: stat.color }}>
                {stat.value}
              </div>
              <div className="text-sm text-gray-400 tracking-wider">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6 mb-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative px-12 py-5 rounded-lg overflow-hidden group"
          >
            <span className="relative z-10 text-xl font-bold tracking-wider flex items-center space-x-3">
              <FaPlay className="w-5 h-5" />
              <span>ENTER ARENA</span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#00f3ff] via-[#9d00ff] to-[#ff00ff] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute inset-0 bg-black rounded-lg" />
            <div className="absolute inset-0 border-2 border-[#00f3ff] rounded-lg" />
            <div className="absolute inset-0 rounded-lg loading-bar" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative px-12 py-5 rounded-lg border-2 border-[#ff00ff] text-[#ff00ff] text-xl font-bold tracking-wider group"
          >
            <span>WATCH TRAILER</span>
            <div className="absolute inset-0 bg-[#ff00ff]/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="text-center">
            <div className="text-[#00f3ff] text-sm tracking-widest mb-2">SCROLL TO EXPLORE</div>
            <div className="w-px h-16 bg-gradient-to-b from-[#00f3ff] to-transparent mx-auto" />
          </div>
        </motion.div>
      </div>

      {/* Floating Game Characters */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 3 }}
        className="absolute left-10 bottom-1/4"
      >
        <div className="w-32 h-32 border border-[#00f3ff]/30 rounded-lg rotate-45" />
      </motion.div>

      <motion.div
        animate={{ y: [0, -30, 0] }}
        transition={{ repeat: Infinity, duration: 4, delay: 0.5 }}
        className="absolute right-10 top-1/4"
      >
        <div className="w-24 h-24 border border-[#ff00ff]/30 rounded-lg" />
      </motion.div>
    </section>
  );
}