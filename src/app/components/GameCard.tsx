'use client';

import { motion } from 'framer-motion';
import { FaStar, FaUsers, FaGamepad, FaHeart } from 'react-icons/fa';

interface GameCardProps {
  title: string;
  category: string;
  rating: number;
  players: string;
  image: string;
  index: number;
  isNew?: boolean;
  isHot?: boolean;
}

export default function GameCard({ title, category, rating, players, image, index, isNew, isHot }: GameCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateY: 90 }}
      whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      whileHover={{ y: -20, scale: 1.02, rotateY: 5 }}
      viewport={{ once: true }}
      className="group relative card-3d"
    >
      {/* Card Background */}
      <div className="relative rounded-2xl overflow-hidden border border-[#00f3ff]/20 bg-gradient-to-b from-black/80 to-gray-900/80 backdrop-blur-sm">
        {/* Game Image */}
        <div className="relative h-56 overflow-hidden">
          <motion.div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${image})` }}
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.5 }}
          />
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
          
          {/* Badges */}
          <div className="absolute top-4 left-4 flex gap-2">
            {isNew && (
              <span className="px-3 py-1 rounded-full bg-[#00ff9d] text-black text-xs font-bold tracking-wider">
                NEW
              </span>
            )}
            {isHot && (
              <span className="px-3 py-1 rounded-full bg-gradient-to-r from-[#ff00ff] to-[#ff6b00] text-white text-xs font-bold tracking-wider">
                HOT
              </span>
            )}
            <span className="px-3 py-1 rounded-full bg-[#00f3ff]/20 text-[#00f3ff] border border-[#00f3ff]/50 text-xs font-bold tracking-wider">
              {category}
            </span>
          </div>
          
          {/* Like Button */}
          <motion.button
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/50 backdrop-blur-sm"
          >
            <FaHeart className="w-5 h-5 text-[#ff00ff]" />
          </motion.button>
        </div>

        {/* Game Info */}
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-xl font-bold tracking-wider group-hover:text-[#00f3ff] transition-colors">
              {title}
            </h3>
            <div className="flex items-center space-x-1">
              <FaStar className="w-4 h-4 text-[#ffd300]" />
              <span className="font-bold">{rating}</span>
            </div>
          </div>
          
          {/* Stats */}
          <div className="flex items-center justify-between text-sm mb-6">
            <div className="flex items-center space-x-2 text-[#00f3ff]">
              <FaUsers />
              <span>{players}</span>
            </div>
            <div className="text-gray-400">
              <span className="px-2 py-1 rounded bg-gray-800/50">VR READY</span>
            </div>
          </div>

          {/* Play Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full py-3 rounded-lg bg-gradient-to-r from-gray-900 to-black border border-[#00f3ff]/30 font-bold tracking-wider flex items-center justify-center space-x-2 group-hover:border-[#00f3ff] transition-all relative overflow-hidden"
          >
            <FaGamepad className="w-5 h-5" />
            <span>LAUNCH GAME</span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#00f3ff]/0 via-[#00f3ff]/20 to-[#00f3ff]/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
          </motion.button>
        </div>
      </div>

      {/* Glow Effect */}
      <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-[#00f3ff] opacity-0 group-hover:opacity-100 transition-all duration-300" />
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#00f3ff]/0 via-[#00f3ff]/10 to-[#00f3ff]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </motion.div>
  );
}