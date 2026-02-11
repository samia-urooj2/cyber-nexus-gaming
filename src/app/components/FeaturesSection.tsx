'use client';

import { motion } from 'framer-motion';
import { 
  FaGamepad, 
  FaTrophy, 
  FaUsers, 
  FaBroadcastTower, 
  FaShieldAlt, 
  FaRocket,
  FaVrCardboard,
  FaBrain,
  FaNetworkWired
} from 'react-icons/fa';
import { GiArtificialIntelligence, GiCrossedSwords } from 'react-icons/gi';

const features = [
  {
    icon: FaVrCardboard,
    title: 'IMMERSIVE VR',
    description: 'Full virtual reality support with 360° environments',
    gradient: 'from-[#00f3ff] to-[#0099ff]',
  },
  {
    icon: GiArtificialIntelligence,
    title: 'AI OPPONENTS',
    description: 'Adaptive AI that learns from your play style',
    gradient: 'from-[#ff00ff] to-[#cc00ff]',
  },
  {
    icon: FaNetworkWired,
    title: '5G READY',
    description: 'Ultra-low latency gaming with 5G support',
    gradient: 'from-[#00ff9d] to-[#00cc7a]',
  },
  {
    icon: FaBrain,
    title: 'NEURAL LINK',
    description: 'Brain-computer interface compatibility',
    gradient: 'from-[#ff6b00] to-[#ff00ff]',
  },
  {
    icon: GiCrossedSwords,
    title: 'ESPORT PRO',
    description: 'Professional tournament infrastructure',
    gradient: 'from-[#9d00ff] to-[#00f3ff]',
  },
  {
    icon: FaBroadcastTower,
    title: 'LIVE STREAM',
    description: 'Integrated streaming with AR overlays',
    gradient: 'from-[#ff0000] to-[#ff6b00]',
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-32 relative">
      {/* Background Grid */}
      <div className="absolute inset-0 gaming-grid opacity-10" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-6 tracking-wider">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f3ff] via-[#ff00ff] to-[#00ff9d] glitch" data-text="NEXT-GEN FEATURES">
              NEXT-GEN FEATURES
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-exo tracking-wider">
            Experience gaming technology from the future, available today
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, scale: 0.8, rotateX: 45 }}
              whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.05, 
                y: -10,
                rotateY: 10,
                boxShadow: '0 20px 40px rgba(0, 243, 255, 0.2)'
              }}
              className="group relative card-3d"
            >
              {/* Main Card */}
              <div className="relative p-8 rounded-2xl border border-[#00f3ff]/20 bg-gradient-to-b from-black/80 to-transparent backdrop-blur-sm h-full">
                {/* Icon Container */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ type: 'spring', damping: 10, delay: index * 0.1 }}
                  className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${feature.gradient}/20 mb-6`}
                >
                  <feature.icon className="w-10 h-10" style={{ color: feature.gradient.split(' ')[1].slice(5) }} />
                </motion.div>
                
                {/* Title */}
                <h3 className="text-2xl font-bold mb-4 tracking-wider group-hover:text-transparent group-hover:bg-clip-text bg-gradient-to-r bg-clip-text transition-all duration-300" style={{ backgroundImage: feature.gradient }}>
                  {feature.title}
                </h3>
                
                {/* Description */}
                <p className="text-gray-400 mb-6">
                  {feature.description}
                </p>

                {/* Animated Line */}
                <motion.div
                  className="h-0.5 w-0 bg-gradient-to-r from-transparent via-current to-transparent"
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  transition={{ delay: index * 0.2, duration: 1 }}
                  style={{ background: `linear-gradient(to right, transparent, ${feature.gradient.split(' ')[1].slice(5)}, transparent)` }}
                />
              </div>

              {/* Hologram Overlay */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-current opacity-0 group-hover:opacity-30 transition-all duration-500" style={{ color: feature.gradient.split(' ')[1].slice(5) }} />
              
              {/* Glow Effect */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" style={{ 
                background: `radial-gradient(circle at center, ${feature.gradient.split(' ')[1].slice(5)}20, transparent 70%)`
              }} />
            </motion.div>
          ))}
        </div>

        {/* Floating Tech Elements */}
        <div className="mt-20 flex justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="relative w-64 h-64"
          >
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
              <motion.div
                key={angle}
                animate={{ 
                  rotate: [0, 360],
                  scale: [1, 1.2, 1]
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  delay: angle / 45
                }}
                className="absolute w-4 h-4 rounded-full bg-[#00f3ff]"
                style={{
                  left: `calc(50% + 100px * cos(${angle}deg))`,
                  top: `calc(50% + 100px * sin(${angle}deg))`,
                  transform: 'translate(-50%, -50%)'
                }}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}