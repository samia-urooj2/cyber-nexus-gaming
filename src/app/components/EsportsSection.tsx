'use client';

import { motion } from 'framer-motion';
import { FaTrophy, FaCalendarAlt, FaDollarSign, FaUsers, FaFire, FaCrown, FaMedal, FaStar } from 'react-icons/fa';
import { GiTrophyCup, GiCrossedSwords, GiRank3 } from 'react-icons/gi';
import AnimatedCounter from './AnimatedCounter';

const tournaments = [
  { 
    name: 'WORLD CYBER CHAMPIONSHIP', 
    prize: '$2,500,000', 
    date: 'DEC 15-20, 2024', 
    teams: 32,
    game: 'CYBER ARENA',
    status: 'LIVE',
    color: '#00f3ff'
  },
  { 
    name: 'PRO LEAGUE FINALS', 
    prize: '$750,000', 
    date: 'NOV 10-12, 2024', 
    teams: 16,
    game: 'NEON COMBAT',
    status: 'UPCOMING',
    color: '#ff00ff'
  },
  { 
    name: 'ROOKIE RISING STARS', 
    prize: '$250,000', 
    date: 'OCT 5-7, 2024', 
    teams: 64,
    game: 'QUANTUM STRIKE',
    status: 'REGISTER',
    color: '#00ff9d'
  },
  { 
    name: 'WOMEN IN ESPORTS', 
    prize: '$500,000', 
    date: 'SEP 20-22, 2024', 
    teams: 24,
    game: 'SYNTH WARRIORS',
    status: 'UPCOMING',
    color: '#9d00ff'
  },
];

const topPlayers = [
  { name: 'CYPHER-77', earnings: '$1.2M', rank: 1, country: 'KR', color: '#ffd300' },
  { name: 'NEO-VECTOR', earnings: '$980K', rank: 2, country: 'US', color: '#00f3ff' },
  { name: 'PHANTOM-X', earnings: '$850K', rank: 3, country: 'DE', color: '#ff00ff' },
  { name: 'ZERO-COOL', earnings: '$720K', rank: 4, country: 'JP', color: '#00ff9d' },
  { name: 'SYNTH-RA', earnings: '$650K', rank: 5, country: 'CN', color: '#9d00ff' },
];



export default function EsportsSection() {
  return (
    <section id="esports" className="py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-gradient-to-r from-[#00f3ff]/10 to-[#ff00ff]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-gradient-to-r from-[#00ff9d]/10 to-[#9d00ff]/10 rounded-full blur-3xl" />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `
            linear-gradient(90deg, transparent 79px, #00f3ff 79px, #00f3ff 81px, transparent 81px),
            linear-gradient(#00f3ff 0.1em, transparent 0.1em)
          `,
          backgroundSize: '100% 2em'
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-6 tracking-wider">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffd300] via-[#ff6b00] to-[#ff0000] glitch" data-text="ESPORTS ARENA">
              ESPORTS ARENA
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-exo tracking-wider">
            Compete in the world&apos;s most prestigious tournaments with record-breaking prize pools
          </p>
        </motion.div>

        {/* Stats Counter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {[
            { icon: GiTrophyCup, value: 58, label: 'TOURNAMENTS', suffix: '+', color: '#ffd300' },
            { icon: FaDollarSign, value: 52, label: 'PRIZE POOLS', suffix: 'M+', color: '#00ff9d' },
            { icon: FaUsers, value: 2500, label: 'PRO TEAMS', suffix: '+', color: '#00f3ff' },
            { icon: FaFire, value: 12, label: 'ACTIVE GAMES', suffix: '+', color: '#ff00ff' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1, type: 'spring' }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="p-6 rounded-2xl border border-current/20 bg-gradient-to-b from-black/50 to-transparent backdrop-blur-sm"
              style={{ color: stat.color }}
            >
              <div className="flex items-center justify-between mb-4">
                <stat.icon className="w-8 h-8" />
                <div className="text-4xl font-bold tracking-tight">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
              </div>
              <div className="text-sm text-gray-400 tracking-wider">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column - Tournaments */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="mb-8 flex items-center justify-between">
              <h3 className="text-2xl font-bold tracking-wider flex items-center space-x-3">
                <GiCrossedSwords className="text-[#ff00ff]" />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#00f3ff] to-[#ff00ff]">
                  LIVE TOURNAMENTS
                </span>
              </h3>
              <button className="px-4 py-2 rounded-lg border border-[#00f3ff]/50 text-[#00f3ff] text-sm tracking-wider hover:bg-[#00f3ff]/10 transition-colors">
                VIEW ALL
              </button>
            </div>

            <div className="space-y-6">
              {tournaments.map((tournament, index) => (
                <motion.div
                  key={tournament.name}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ x: 10, scale: 1.02 }}
                  className="group relative rounded-xl overflow-hidden border border-current/20 p-6 backdrop-blur-sm"
                  style={{ color: tournament.color }}
                >
                  {/* Background Gradient */}
                  <div className="absolute inset-0 opacity-10 bg-gradient-to-r from-current/20 to-transparent" />
                  
                  {/* Content */}
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <div className="flex items-center space-x-3 mb-2">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold tracking-wider ${
                            tournament.status === 'LIVE' ? 'bg-[#00ff9d] text-black' :
                            tournament.status === 'UPCOMING' ? 'bg-[#00f3ff] text-black' :
                            'bg-[#ff00ff] text-white'
                          }`}>
                            {tournament.status}
                          </span>
                          <span className="text-sm opacity-80">{tournament.game}</span>
                        </div>
                        <h4 className="text-xl font-bold tracking-wider mb-2">{tournament.name}</h4>
                      </div>
                      <GiTrophyCup className="w-8 h-8 opacity-50" />
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <FaDollarSign />
                          <span className="font-bold">{tournament.prize}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <FaCalendarAlt />
                          <span>{tournament.date}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <FaUsers />
                          <span>{tournament.teams} TEAMS</span>
                        </div>
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-6 py-2 rounded-lg border border-current font-bold tracking-wider hover:bg-current/10 transition-colors"
                      >
                        {tournament.status === 'REGISTER' ? 'REGISTER NOW' : 'WATCH LIVE'}
                      </motion.button>
                    </div>

                    {/* Progress Bar */}
                   <div className="mt-6">
  <div className="flex justify-between text-xs mb-2">
    <span>REGISTRATION PROGRESS</span>
    <span>85%</span> {/* Fixed value */}
  </div>
  <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden">
    <motion.div
      initial={{ width: 0 }}
      whileInView={{ width: '85%' }} 
      transition={{ duration: 1, delay: 0.5 }}
      className="h-full rounded-full"
      style={{ background: `linear-gradient(90deg, ${tournament.color}, ${tournament.color}80)` }}
    />
  </div>
</div>
</div>
                  {/* Hover Glow */}
                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-current opacity-0 group-hover:opacity-50 transition-all duration-300 rounded-xl" />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Leaderboard */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="mb-8">
              <h3 className="text-2xl font-bold tracking-wider flex items-center space-x-3 mb-6">
                <GiRank3 className="text-[#ffd300]" />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#ffd300] to-[#ff6b00]">
                  GLOBAL LEADERBOARD
                </span>
              </h3>

              {/* Leaderboard Table */}
              <div className="rounded-xl border border-[#00f3ff]/20 bg-gradient-to-b from-black/50 to-transparent backdrop-blur-sm overflow-hidden">
                <div className="grid grid-cols-12 gap-4 p-4 border-b border-[#00f3ff]/20 text-sm text-gray-400 tracking-wider">
                  <div className="col-span-1">RANK</div>
                  <div className="col-span-5">PLAYER</div>
                  <div className="col-span-4">EARNINGS</div>
                  <div className="col-span-2">REGION</div>
                </div>

                <div className="divide-y divide-[#00f3ff]/10">
                  {topPlayers.map((player, index) => (
                    <motion.div
                      key={player.name}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ backgroundColor: 'rgba(0, 243, 255, 0.05)' }}
                      className="grid grid-cols-12 gap-4 p-4 items-center"
                    >
                      <div className="col-span-1">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                          player.rank === 1 ? 'bg-gradient-to-br from-[#ffd300] to-[#ff6b00] text-black' :
                          player.rank === 2 ? 'bg-gradient-to-br from-[#00f3ff] to-[#0099ff] text-black' :
                          player.rank === 3 ? 'bg-gradient-to-br from-[#ff00ff] to-[#cc00ff] text-black' :
                          'bg-gray-800 text-gray-400'
                        }`}>
                          {player.rank}
                          {player.rank <= 3 && <FaCrown className="w-3 h-3 ml-1" />}
                        </div>
                      </div>
                      <div className="col-span-5">
                        <div className="font-bold tracking-wider">{player.name}</div>
                        <div className="text-xs text-gray-500 flex items-center space-x-2">
                          <FaStar className="w-3 h-3 text-[#ffd300]" />
                          <span>TOP {player.rank * 100} RATING</span>
                        </div>
                      </div>
                      <div className="col-span-4">
                        <div className="font-bold" style={{ color: player.color }}>
                          {player.earnings}
                        </div>
                      </div>
                      <div className="col-span-2">
                        <div className="flex items-center space-x-2">
                          <div className="w-6 h-4 rounded-sm bg-gradient-to-r from-current/50 to-current" style={{ color: player.color }} />
                          <span className="font-mono tracking-wider">{player.country}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Featured Player */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                viewport={{ once: true }}
                className="mt-8 p-6 rounded-xl border border-[#ff00ff]/30 bg-gradient-to-r from-[#ff00ff]/10 to-transparent backdrop-blur-sm"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#ffd300] to-[#ff6b00] flex items-center justify-center font-bold text-black">
                      <FaCrown className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-bold text-xl tracking-wider">CYPHER-77</div>
                      <div className="text-sm text-gray-400">WORLD CHAMPION 2024</div>
                    </div>
                  </div>
                  <FaMedal className="w-8 h-8 text-[#ffd300]" />
                </div>
                <p className="text-gray-300 mb-4">
                  &quot;Winning the Cyber Championship was just the beginning. The real challenge starts now.&quot;
                </p>
                <button className="w-full py-3 rounded-lg border border-[#ff00ff] text-[#ff00ff] font-bold tracking-wider hover:bg-[#ff00ff]/10 transition-colors">
                  VIEW PROFILE
                </button>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="p-8 rounded-2xl border border-[#00f3ff]/30 bg-gradient-to-r from-[#00f3ff]/10 via-[#ff00ff]/10 to-[#00ff9d]/10 backdrop-blur-sm">
            <h3 className="text-3xl font-bold tracking-wider mb-4">
              READY TO COMPETE?
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Join thousands of pro players and compete in tournaments with life-changing prize pools
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-lg bg-gradient-to-r from-[#00f3ff] to-[#0099ff] font-bold tracking-wider"
              >
                START YOUR JOURNEY
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-lg border-2 border-[#ff00ff] text-[#ff00ff] font-bold tracking-wider hover:bg-[#ff00ff]/10 transition-colors"
              >
                VIEW TOURNAMENT RULES
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 4 }}
        className="absolute top-1/4 left-10"
      >
        <div className="w-16 h-16 border border-[#00f3ff]/30 rounded-lg rotate-45" />
      </motion.div>
      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 3, delay: 1 }}
        className="absolute bottom-1/4 right-10"
      >
        <div className="w-12 h-12 border border-[#ff00ff]/30 rounded-full" />
      </motion.div>
    </section>
  );
}