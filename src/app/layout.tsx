import type { Metadata } from 'next';
import { Orbitron, Rajdhani, Exo_2 } from 'next/font/google';
import './globals.css';
import MatrixRain from './components/MatrixRain';
import Navigation from './components/Navigation';

const orbitron = Orbitron({ 
  subsets: ['latin'],
  variable: '--font-orbitron',
  weight: ['400', '500', '700', '900']
});

const rajdhani = Rajdhani({ 
  subsets: ['latin'],
  variable: '--font-rajdhani',
  weight: ['300', '400', '500', '600', '700']
});

const exo2 = Exo_2({
  subsets: ['latin'],
  variable: '--font-exo',
  weight: ['400', '500', '600', '700']
});

export const metadata: Metadata = {
  title: 'CYBERNEXUS - Next-Gen Gaming Platform',
  description: 'Enter the future of competitive gaming with immersive VR, AI opponents, and professional esports infrastructure',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${orbitron.variable} ${rajdhani.variable} ${exo2.variable}`}>
      <body className="antialiased">
        <MatrixRain />
        <Navigation />
        <main className="relative z-10">
          {children}
        </main>
        
        {/* Footer */}
        <footer className="relative z-10 border-t border-[#00f3ff]/20 py-12 mt-32">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
              <div>
                <h3 className="text-2xl font-bold mb-4 tracking-wider">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f3ff] to-[#ff00ff]">
                    CYBERNEXUS
                  </span>
                </h3>
                <p className="text-gray-400">
                  Pushing the boundaries of gaming technology since 2024
                </p>
              </div>
              
              {['COMPANY', 'GAMES', 'ESPORTS', 'SUPPORT'].map((category) => (
                <div key={category}>
                  <h4 className="text-[#00f3ff] font-bold mb-4 tracking-wider">{category}</h4>
                  <ul className="space-y-2">
                    {[1, 2, 3, 4].map((i) => (
                      <li key={i}>
                        <a href="#" className="text-gray-400 hover:text-[#00f3ff] transition-colors">
                          Link {i}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            
            <div className="mt-12 pt-8 border-t border-[#00f3ff]/10 text-center">
              <p className="text-gray-400">
                © 2024 CYBERNEXUS GAMING. ALL RIGHTS RESERVED. 
                <span className="block text-sm mt-2 text-[#00f3ff]">
                  ▲▼▲▼ THIS IS THE FUTURE ▲▼▲▼
                </span>
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}