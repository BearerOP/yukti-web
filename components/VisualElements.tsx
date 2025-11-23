import React from 'react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { Bell, Search, Wallet, BarChart2, Home, User, TrendingUp, ArrowUpRight } from 'lucide-react';

const data = [
  { name: 'Mon', value: 40 },
  { name: 'Tue', value: 55 },
  { name: 'Wed', value: 45 },
  { name: 'Thu', value: 75 },
  { name: 'Fri', value: 65 },
  { name: 'Sat', value: 85 },
  { name: 'Sun', value: 95 },
];

// Recreating the "Trending Now" chart visual from the prompt
export const MiniChart: React.FC = () => {
  return (
    <div className="w-full h-full bg-primary text-white rounded-[2rem] p-6 flex flex-col shadow-xl relative overflow-hidden group">
        <div className="z-10 relative">
            <div className="flex justify-between items-start">
                <div>
                    <div className="text-2xl font-bold mb-1">24.5 SOL <span className="text-accent text-sm">↑</span></div>
                    <div className="text-xs text-gray-300 mb-4">Total Volume</div>
                </div>
                <div className="bg-white/10 p-2 rounded-full">
                    <TrendingUp size={16} />
                </div>
            </div>
        </div>
      <div className="absolute bottom-0 left-0 right-0 h-24 w-full opacity-50 group-hover:opacity-100 transition-opacity">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <Line 
                type="monotone" 
                dataKey="value" 
                stroke="#4ADE80" 
                strokeWidth={3} 
                dot={false} 
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export const ActivityRing: React.FC = () => {
    return (
        <div className="bg-secondary rounded-full p-8 relative flex items-center justify-center w-48 h-48">
            <svg className="transform -rotate-90 w-32 h-32">
                <circle cx="64" cy="64" r="60" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-gray-200" />
                <circle cx="64" cy="64" r="60" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray="377" strokeDashoffset="280" className="text-primary" />
            </svg>
            <div className="absolute text-center">
                <span className="text-2xl font-bold text-primary">2%</span>
                <p className="text-[10px] text-gray-500">Platform Fee</p>
            </div>
        </div>
    )
}

// The specific Mobile App UI Mockup based on the user's image
export const AppMockup: React.FC = () => {
    return (
        <div className="w-full h-full bg-[#03100c] text-white relative overflow-hidden font-sans flex flex-col">
            {/* Status Bar Mock */}
            <div className="px-6 py-3 flex justify-between items-center text-xs font-bold">
                <span>11:01</span>
                <div className="flex gap-1">
                    <span>Wifi</span>
                    <span>92%</span>
                </div>
            </div>

            {/* App Header */}
            <div className="px-5 pt-2 pb-4 flex justify-between items-center">
                <div>
                    <p className="text-xs text-gray-400">Welcome back 👋</p>
                    <h2 className="text-xl font-serif">Admin User</h2>
                </div>
                <div className="flex gap-3">
                    <div className="w-10 h-10 bg-[#11302a] rounded-xl flex items-center justify-center">
                        <Bell size={18} className="text-accent" />
                    </div>
                    <div className="w-10 h-10 bg-[#11302a] rounded-xl flex items-center justify-center border border-white/10">
                        <User size={18} className="text-white" />
                    </div>
                </div>
            </div>

            {/* Search Bar */}
            <div className="px-5 mb-6">
                <div className="bg-white rounded-full h-12 flex items-center px-4 gap-3">
                    <Search size={20} className="text-gray-400" />
                    <span className="text-gray-400 text-sm">Search for an event ...</span>
                </div>
            </div>

            {/* Scrollable Content Area */}
            <div className="flex-1 overflow-y-auto no-scrollbar pb-20">
                {/* Featured Card */}
                <div className="px-5 mb-8">
                    <div className="bg-gradient-to-br from-[#0b221e] to-[#051512] rounded-3xl p-6 relative overflow-hidden border border-white/5 h-56 flex flex-col justify-end">
                        {/* Decorative Background Elements */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-2xl translate-x-10 -translate-y-10"></div>
                        
                        <div className="absolute top-4 left-4 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1">
                            <span className="text-[#fbbf24]">★</span>
                            <span className="text-[10px] font-medium text-white">Featured</span>
                        </div>

                        <div className="relative z-10">
                            <h3 className="text-2xl font-bold leading-tight mb-4">Bihar Assembly<br/>Elections 2025'</h3>
                            <button className="bg-white text-black text-xs font-bold px-6 py-2.5 rounded-full flex items-center gap-2 w-max">
                                Explore <ArrowUpRight size={14} />
                            </button>
                        </div>
                        
                         {/* Abstract leaf/flower pattern from screenshot approximation */}
                         <div className="absolute right-0 bottom-0 opacity-20">
                            <svg width="120" height="120" viewBox="0 0 100 100" fill="currentColor" className="text-accent">
                                <path d="M50 0 C 60 40 100 50 50 100 C 40 60 0 50 50 0" />
                            </svg>
                         </div>
                    </div>
                </div>

                {/* Trending Section */}
                <div className="px-5 mb-4">
                    <div className="flex justify-between items-end mb-4">
                        <h3 className="text-xl font-serif">Trending Now</h3>
                        <span className="text-xs text-gray-400 flex items-center gap-1">See All <ArrowUpRight size={10} /></span>
                    </div>
                    
                    {/* Chips */}
                    <div className="flex gap-3 overflow-x-auto no-scrollbar mb-6">
                        <button className="bg-accent text-[#03100c] px-5 py-2 rounded-full text-xs font-bold">All</button>
                        <button className="bg-[#11302a] border border-white/10 text-gray-300 px-5 py-2 rounded-full text-xs">CRYPTO</button>
                        <button className="bg-[#11302a] border border-white/10 text-gray-300 px-5 py-2 rounded-full text-xs">STOCKS</button>
                        <button className="bg-[#11302a] border border-white/10 text-gray-300 px-5 py-2 rounded-full text-xs">POLITICS</button>
                    </div>

                    {/* Poll Card */}
                    <div className="bg-[#0b221e] rounded-3xl p-5 border border-white/5">
                        <div className="flex justify-between items-start mb-4">
                            <span className="text-xs font-bold text-[#fb7185] tracking-wider">POLITICS</span>
                            <div className="bg-white/10 px-2 py-1 rounded text-[10px] flex items-center gap-1">
                                <TrendingUp size={10} className="text-accent" />
                                <span>11 %</span>
                            </div>
                        </div>
                        
                        <p className="text-sm font-medium mb-6 leading-relaxed">Will prashant kishor agree to NDA aliiance??</p>
                        
                        <div className="grid grid-cols-2 gap-3">
                            <button className="bg-[#15352d] hover:bg-accent/20 border border-white/5 hover:border-accent/50 transition-all py-3 rounded-xl flex flex-col items-center justify-center group">
                                <span className="text-[10px] text-gray-400 uppercase mb-1">Yes</span>
                                <span className="font-bold text-white group-hover:text-accent">0.95 SOL</span>
                            </button>
                            <button className="bg-[#15352d] hover:bg-red-500/20 border border-white/5 hover:border-red-500/50 transition-all py-3 rounded-xl flex flex-col items-center justify-center group">
                                <span className="text-[10px] text-gray-400 uppercase mb-1">No</span>
                                <span className="font-bold text-white group-hover:text-red-400">0.05 SOL</span>
                            </button>
                        </div>
                        <div className="mt-3 text-[10px] text-gray-500 flex items-center gap-1">
                            <span>💰 0.00 SOL</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Nav */}
            <div className="absolute bottom-0 w-full bg-[#051512]/90 backdrop-blur-md border-t border-white/5 py-4 px-8 flex justify-between items-center">
                <div className="flex flex-col items-center gap-1 text-accent">
                    <BarChart2 size={20} />
                    <span className="text-[10px]">Polls</span>
                </div>
                <div className="flex flex-col items-center gap-1 text-gray-500">
                    <TrendingUp size={20} />
                    <span className="text-[10px]">Portfolio</span>
                </div>
                <div className="flex flex-col items-center gap-1 text-gray-500">
                    <Wallet size={20} />
                    <span className="text-[10px]">Wallet</span>
                </div>
            </div>
        </div>
    );
};