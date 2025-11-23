import React, { useState } from 'react';
import {
  Menu,
  X,
  ArrowRight,
  Smartphone,
  Shield,
  TrendingUp,
  Users,
  Globe,
  Zap,
  DollarSign,
  Lock
} from 'lucide-react';
import ChatWidget from './components/ChatWidget';
import { MiniChart, ActivityRing, AppMockup } from './components/VisualElements';
import { Marquee } from './components/ui/marquee';

const YOUTUBE_VIDEO_ID = 'N0Z9dsWg96Q';

const TECH_STACK_ITEMS = [
  { name: 'Solana', logo: 'https://cryptologos.cc/logos/solana-sol-logo.svg?v=024' },
  { name: 'Anchor', logo: '/anchor-logo.webp' },
  { name: 'React Native', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'TypeScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
  { name: 'Socket.io', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/socketio/socketio-original.svg' }
];

const TechStackCard = ({ name, logo }: { name: string; logo: string }) => (
  <figure className="relative h-20 w-40 cursor-default overflow-hidden  px-5 py-4  flex items-center justify-center">
    <img 
      src={logo} 
      alt={name}
      className="h-14 w-auto max-w-[120px] object-contain"
      onError={(e) => {
        // Fallback to a placeholder if image fails to load
        const target = e.target as HTMLImageElement;
        target.src = `https://via.placeholder.com/120x40/1A3C34/FFFFFF?text=${encodeURIComponent(name)}`;
        target.className = 'h-10 w-auto max-w-[120px] object-contain';
      }}
    />
  </figure>
);

const App: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      {/* Navbar */}
      <nav className="w-full px-6 py-5 flex justify-between items-center sticky top-0 z-40 bg-[#F9F9F7]/90 backdrop-blur-md border-b border-gray-200/50">
        <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">Y</div>
            <h1 className="text-2xl font-bold text-primary tracking-tight">Projekt<span className="text-gray-400 font-normal text-sm ml-1">YUKTI</span></h1>
        </div>
        
        <div className="hidden md:flex gap-8 text-sm font-medium text-gray-600">
          <a href="#" className="hover:text-primary transition-colors">Home</a>
          <a href="#markets" className="hover:text-primary transition-colors">Markets</a>
          <a href="#features" className="hover:text-primary transition-colors">Features</a>
          <a href="#faq" className="hover:text-primary transition-colors">FAQ</a>
        </div>

        <div className="hidden md:block">
            <button className="bg-primary hover:bg-primary-dark text-white px-6 py-2.5 rounded-full text-sm font-medium transition-all shadow-md hover:shadow-lg">
                Launch App
            </button>
        </div>

        <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-white pt-24 px-6 md:hidden animate-fade-in">
           <div className="flex flex-col gap-6 text-xl font-medium text-primary">
            <a href="#" onClick={() => setMobileMenuOpen(false)}>Home</a>
            <a href="#markets" onClick={() => setMobileMenuOpen(false)}>Markets</a>
            <a href="#features" onClick={() => setMobileMenuOpen(false)}>Features</a>
            <button className="bg-primary text-white py-3 rounded-xl mt-4">Launch App</button>
           </div>
        </div>
      )}

      {/* Hero Section */}
      <header className="px-6 pt-12 pb-20 lg:px-16 xl:px-24 w-full max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Hero Text */}
            <div className="lg:col-span-6 space-y-8 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-1.5 shadow-sm">
                    <div className="flex -space-x-2">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 flex items-center justify-center text-[8px] text-white font-bold">SOL</div>
                    </div>
                    <span className="text-xs font-medium text-gray-500">Powered by Solana</span>
                </div>
                
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-primary leading-[1.15]">
                    Trade Your Opinions <br/>
                    <span className="text-gray-400">On The</span> <br/>
                    Blockchain
                </h1>
                
                <p className="text-gray-500 text-lg max-w-lg mx-auto lg:mx-0">
                    A decentralized prediction market where you can trade on real-world outcomes. Create polls, place bets in SOL, and win with dynamic odds.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                    <button className="bg-primary text-white px-8 py-4 rounded-full font-medium hover:bg-primary-dark transition-all shadow-lg shadow-primary/20">
                        Start Trading
                    </button>
                    <button className="bg-white text-primary border border-gray-200 px-8 py-4 rounded-full font-medium hover:bg-gray-50 transition-all">
                        View Markets
                    </button>
                </div>
            </div>

            {/* Hero Visuals Grid */}
            <div className="lg:col-span-6 relative">
                <div className="grid grid-cols-2 gap-4 p-4">
                    {/* Top Left Card */}
                    <div className="col-span-1 bg-[#F2E8D5] rounded-[2.5rem] p-6 flex flex-col justify-between h-64 shadow-sm">
                       <div>
                            <div className="flex items-center gap-2 mb-2">
                                <span className="text-2xl font-bold">2.4s</span>
                            </div>
                            <p className="text-sm text-gray-600">Finality Time</p>
                       </div>
                       <Zap size={32} className="text-gray-700" />
                    </div>

                    {/* Top Right (Phone Mockup) */}
                    <div className="col-span-1 row-span-2 bg-black rounded-[2.5rem] overflow-hidden shadow-2xl relative h-[32rem] group border-[8px] border-gray-900">
                        <AppMockup />
                    </div>

                    {/* Bottom Left (Chart) */}
                    <div className="col-span-1 h-52 mt-[-2rem]">
                        <MiniChart />
                    </div>
                </div>
            </div>
        </div>
      </header>

      {/* Tech Stack Marquee */}
      <section className="w-full  py-10">
        <div className="relative mx-auto flex w-full max-w-7xl items-center justify-center overflow-hidden px-6">
          <Marquee pauseOnHover className="[--duration:18s] [--gap:2.5rem]" repeat={4}>
            {TECH_STACK_ITEMS.map((item) => (
              <TechStackCard key={`tech-${item.name}`} name={item.name} logo={item.logo} />
            ))}
          </Marquee>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white  to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white  to-transparent" />
        </div>
      </section>

      {/* Video Demo Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto w-full">
        <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">See Yukti in Action</h2>
            <p className="text-gray-500">Watch how easy it is to place a bet on the blockchain.</p>
        </div>
        <div className="relative w-full max-w-4xl mx-auto aspect-video bg-[#03100c] rounded-[2rem] overflow-hidden shadow-2xl border border-gray-800">
            <iframe
              src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?rel=0&modestbranding=1`}
              title="Yukti App Demo"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="w-full h-full"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-primary/40" />
        </div>
      </section>

      {/* Promotional Section (Dark Mode Theme Match) */}
      <section className="w-full px-6 py-10">
        <div className="relative mx-auto flex w-full max-w-7xl flex-col overflow-hidden rounded-[3rem] bg-[#03100c] px-6 py-16 text-white sm:px-10 lg:px-20">
          <div className="pointer-events-none absolute inset-0 opacity-20">
            <div
              className="absolute inset-0"
              style={{ backgroundImage: 'radial-gradient(#4ADE80 1px, transparent 1px)', backgroundSize: '30px 30px' }}
            ></div>
          </div>

          <div className="relative grid items-center gap-12 md:grid-cols-2">
            <div className="space-y-6 text-center md:text-left">
              <h2 className="text-3xl font-medium leading-tight md:text-5xl">
                Decentralized & <br /> Built for <span className="font-serif italic text-accent">Trust</span>
              </h2>
              <p className="text-gray-400">
                Our platform leverages Solana's high speed and low transaction costs. All funds are held in secure Escrow PDAs,
                ensuring transparency.
              </p>
              <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-start">
                <button className="w-full rounded-full bg-accent px-6 py-3 font-bold text-[#03100c] transition-colors hover:bg-accent/90 sm:w-auto">
                  Explore Markets
                </button>
              </div>
            </div>
            <div className="flex justify-center md:justify-end">
              <div className="relative flex h-64 w-64 items-center justify-center rounded-full border-4 border-white/10 bg-gradient-to-br from-[#0b221e] to-primary md:h-80 md:w-80">
                <Shield size={80} className="text-accent" />
                <div className="absolute -top-4 -right-4 max-w-[150px] rounded-2xl bg-white p-4 text-primary shadow-lg">
                  <p className="text-xs font-bold">Escrow Secure</p>
                </div>
                <div className="absolute -bottom-4 -left-4 rounded-2xl border border-white/10 bg-[#1A3C34] p-4 text-white shadow-lg">
                  <p className="text-xs font-bold">AMM Dynamic Odds</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">The Yukti Advantage</p>
            <h2 className="text-3xl md:text-4xl font-medium text-primary">Why Bet on Yukti?</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-[#F4F4F2] rounded-[2rem] p-8 flex flex-col items-center text-center hover:shadow-lg transition-shadow group">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                    <TrendingUp size={32} className="text-primary" />
                </div>
                <h3 className="text-xl font-medium mb-4">Dynamic Odds</h3>
                <p className="text-sm text-gray-500 mb-8">Our Automated Market Maker (AMM) adjusts odds in real-time based on market supply and demand.</p>
            </div>

            {/* Card 2 (Dark) */}
            <div className="bg-primary text-white rounded-[2rem] p-8 flex flex-col items-center text-center relative overflow-hidden shadow-xl">
                 <div className="absolute inset-0 opacity-10">
                    <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <path d="M0 100 C 20 0 50 0 100 100" stroke="white" fill="none" strokeWidth="2" />
                    </svg>
                </div>
                <h3 className="text-xl font-medium mb-4 relative z-10">Platform Fee</h3>
                <p className="text-sm text-white/70 mb-8 relative z-10">We charge a minimal 2% fee only on winnings, ensuring fair returns for all participants.</p>
                <ActivityRing />
            </div>

            {/* Card 3 */}
            <div className="bg-[#F4F4F2] rounded-[2rem] p-8 flex flex-col items-center text-center hover:shadow-lg transition-shadow group">
                 <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                    <Lock size={32} className="text-primary" />
                </div>
                <h3 className="text-xl font-medium mb-4">Secure Escrow</h3>
                <p className="text-sm text-gray-500 mb-8">Funds are locked in PDA-based accounts on the Solana blockchain. Only smart contracts can release them.</p>
            </div>
        </div>
      </section>

      {/* Bento Features */}
      <section id="features" className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-12 gap-12 items-center mb-20">
                <div className="md:col-span-5">
                    <h2 className="text-4xl font-medium text-primary leading-tight mb-6">
                        Change <span className="font-bold">The Way</span> You <br/>
                        View <span className="font-bold">The Future</span>
                    </h2>
                    <p className="text-gray-500 mb-6">
                        From politics to crypto prices, predict the outcome and get paid instantly when you're right.
                    </p>
                    <button className="bg-primary text-white px-6 py-3 rounded-full text-sm">Read Whitepaper</button>
                </div>
                <div className="md:col-span-7 grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-6 rounded-3xl hover:bg-gray-100 transition-colors">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                            <Smartphone className="text-primary" size={20} />
                        </div>
                        <h4 className="font-bold mb-2">Mobile First</h4>
                        <h5 className="font-medium mb-2 text-sm text-gray-600">Native React Native App</h5>
                        <p className="text-xs text-gray-400">Bet on the go with our optimized mobile experience.</p>
                    </div>
                    <div className="bg-gray-50 p-6 rounded-3xl hover:bg-gray-100 transition-colors">
                         <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                            <Shield className="text-primary" size={20} />
                        </div>
                        <h4 className="font-bold mb-2">Audited Logic</h4>
                        <h5 className="font-medium mb-2 text-sm text-gray-600">Overflow Protection</h5>
                        <p className="text-xs text-gray-400">Calculations secured by Rust & Anchor framework.</p>
                    </div>
                     <div className="bg-gray-50 p-6 rounded-3xl hover:bg-gray-100 transition-colors">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                            <TrendingUp className="text-primary" size={20} />
                        </div>
                        <h4 className="font-bold mb-2">Live Updates</h4>
                        <h5 className="font-medium mb-2 text-sm text-gray-600">Socket.io + On-Chain</h5>
                        <p className="text-xs text-gray-400">See odds shift in real-time as bets come in.</p>
                    </div>
                     <div className="bg-gray-50 p-6 rounded-3xl hover:bg-gray-100 transition-colors">
                         <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                            <DollarSign className="text-primary" size={20} />
                        </div>
                        <h4 className="font-bold mb-2">Instant Pay</h4>
                        <h5 className="font-medium mb-2 text-sm text-gray-600">Smart Contract Settlement</h5>
                        <p className="text-xs text-gray-400">Winners are credited automatically upon resolution.</p>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Services / How it Works */}
      <section id="markets" className="py-20 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-medium text-primary mb-2">How It Works</h2>
        <p className="text-gray-500 mb-12 max-w-xl">A simple 3-step process to start trading your opinions on the blockchain.</p>
        
        <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-[#F9F9F7] p-8 rounded-3xl border border-transparent hover:border-primary/10 transition-all group">
                <div className="mb-6 bg-white w-12 h-12 rounded-xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform"><Users size={24} className="text-primary" /></div>
                <h3 className="text-lg font-bold text-primary mb-3">1. Create or Select</h3>
                <p className="text-sm text-gray-500 mb-6">Browse active polls on politics, crypto, or sports. Or create your own binary poll by staking initial liquidity.</p>
            </div>

            <div className="bg-primary p-8 rounded-[1.5rem] text-white transform md:-translate-y-4 shadow-xl relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-2xl"></div>
                 <div className="mb-6 bg-white/10 w-12 h-12 rounded-xl flex items-center justify-center backdrop-blur-sm"><DollarSign size={24} className="text-accent" /></div>
                <h3 className="text-lg font-bold mb-3">2. Place Your Bet</h3>
                <p className="text-sm text-white/70 mb-6">Use SOL to bet 'Yes' or 'No'. The AMM calculates your potential payout based on current pool ratios.</p>
            </div>

            <div className="bg-[#F9F9F7] p-8 rounded-[1.5rem] border border-transparent hover:border-primary/10 transition-all group">
                 <div className="mb-6 bg-white w-12 h-12 rounded-xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform"><Shield size={24} className="text-primary" /></div>
                <h3 className="text-lg font-bold text-primary mb-3">3. Win & Withdraw</h3>
                <p className="text-sm text-gray-500 mb-6">When the event concludes, admins settle the market. Winners claim their share of the pool instantly.</p>
            </div>
        </div>
      </section>

      {/* Download CTA */}
      <section className="px-6 pb-20">
      <div className="bg-[#03100c] rounded-[3rem] p-10 md:p-20 relative overflow-hidden max-w-7xl mx-auto text-center">
             {/* Background curves */}
             <div className="absolute inset-0 opacity-10">
                 <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                     <path d="M0 50 Q 50 100 100 50" stroke="white" fill="none" strokeWidth="2" />
                     <path d="M0 30 Q 50 80 100 30" stroke="white" fill="none" strokeWidth="2" />
                 </svg>
             </div>
             
             <div className="relative z-10 max-w-2xl mx-auto">
                 <h2 className="text-3xl md:text-4xl font-medium text-white mb-4">
                     Join The Future Of <br/> Decentralized Prediction
                 </h2>
                 <p className="text-white/60 text-sm mb-10">
                     Available soon on iOS and Android. Sign up for early access and get notified when we launch.
                 </p>
                 
                 <div className="bg-[#E8F1EE] rounded-full p-1.5 pl-6 flex items-center justify-between max-w-md mx-auto">
                     <input type="email" placeholder="Enter your email here" className="bg-transparent outline-none text-primary w-full placeholder:text-gray-400 text-sm" />
                     <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-primary hover:scale-105 transition-transform shadow-sm">
                         <ArrowRight size={16} />
                     </button>
                 </div>
                 
                 <div className="mt-12 flex flex-col sm:flex-row justify-center gap-4">
                     <button className="bg-black text-white px-6 py-3 rounded-xl flex items-center gap-3 hover:bg-gray-900 transition-colors border border-gray-800">
                         <div className="text-left">
                             <p className="text-[10px] uppercase text-gray-400">Coming soon to</p>
                             <p className="text-sm font-bold">Apple Store</p>
                         </div>
                     </button>
                     <button className="bg-black text-white px-6 py-3 rounded-xl flex items-center gap-3 hover:bg-gray-900 transition-colors border border-gray-800">
                         <div className="text-left">
                             <p className="text-[10px] uppercase text-gray-400">Coming soon to</p>
                             <p className="text-sm font-bold">Google Play</p>
                         </div>
                     </button>
                 </div>
             </div>
          </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#F5F5F3] pt-20 pb-10 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-10 mb-20">
            <div className="col-span-2">
                <h2 className="text-3xl font-bold text-primary mb-6">Projekt<br/><span className="tracking-widest text-sm uppercase text-gray-500">YUKTI</span></h2>
                <div className="flex gap-4 text-gray-600">
                    <Globe size={20} className="hover:text-primary cursor-pointer" />
                    <Smartphone size={20} className="hover:text-primary cursor-pointer" />
                    <Users size={20} className="hover:text-primary cursor-pointer" />
                </div>
                <p className="mt-4 text-xs text-gray-400 max-w-xs">
                    A decentralized application built on Solana. Trading involves risk. Please do your own research.
                </p>
            </div>
            
            <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-6">Platform</h4>
                <ul className="space-y-4 text-sm text-gray-600">
                    <li><a href="#" className="hover:text-primary">Markets</a></li>
                    <li><a href="#" className="hover:text-primary">Create Poll</a></li>
                    <li><a href="#" className="hover:text-primary">Leaderboard</a></li>
                    <li><a href="#" className="hover:text-primary">Tokenomics</a></li>
                </ul>
            </div>

             <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-6">Support</h4>
                <ul className="space-y-4 text-sm text-gray-600">
                    <li><a href="#" className="hover:text-primary">Help Center</a></li>
                    <li><a href="#" className="hover:text-primary">Community Discord</a></li>
                    <li><a href="#" className="hover:text-primary">Documentation</a></li>
                </ul>
            </div>

             <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-6">Legal</h4>
                <ul className="space-y-4 text-sm text-gray-600">
                    <li><a href="#" className="hover:text-primary">Privacy Policy</a></li>
                    <li><a href="#" className="hover:text-primary">Terms of Service</a></li>
                    <li><a href="#" className="hover:text-primary">Risk Disclosure</a></li>
                </ul>
            </div>
        </div>

        <div className="max-w-7xl mx-auto border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400">
            <p>© Projekt Yukti 2025 | All Rights Reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
                <span>Built with ❤️ on Solana</span>
            </div>
        </div>
      </footer>
      
      <ChatWidget />
    </div>
  );
};

export default App;