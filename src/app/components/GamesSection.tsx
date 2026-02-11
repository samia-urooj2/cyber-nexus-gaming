'use client';

import { motion } from 'framer-motion';
import GameCard from './GameCard';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCoverflow } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-coverflow';

const games = [
  {
    title: 'Cyber Revolution',
    category: 'FPS',
    rating: 4.9,
    players: '2.4M Online',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&auto=format&fit=crop',
  },
  {
    title: 'Shadow Realms',
    category: 'RPG',
    rating: 4.8,
    players: '1.8M Online',
    image: 'https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?w-800&auto=format&fit=crop',
  },
  {
    title: 'Quantum Race',
    category: 'Racing',
    rating: 4.7,
    players: '1.2M Online',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&auto=format&fit=crop',
  },
  {
    title: 'Battlefield X',
    category: 'Battle Royale',
    rating: 4.9,
    players: '3.1M Online',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&auto=format&fit=crop',
  },
  {
    title: 'Mystic Quest',
    category: 'Adventure',
    rating: 4.6,
    players: '890K Online',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&auto=format&fit=crop',
  },
];

export default function GamesSection() {
  return (
    <section id="games" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
              FEATURED GAMES
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Discover our award-winning collection of games with stunning graphics and immersive gameplay
          </p>
        </motion.div>

        <div className="hidden lg:block">
          <Swiper
            effect={'coverflow'}
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={'auto'}
            coverflowEffect={{
              rotate: 50,
              stretch: 0,
              depth: 100,
              modifier: 1,
              slideShadows: true,
            }}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            modules={[EffectCoverflow, Autoplay]}
            className="mySwiper"
          >
            {games.map((game, index) => (
              <SwiperSlide key={game.title} className="max-w-md">
                <GameCard {...game} index={index} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-8">
          {games.slice(0, 4).map((game, index) => (
            <GameCard key={game.title} {...game} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}