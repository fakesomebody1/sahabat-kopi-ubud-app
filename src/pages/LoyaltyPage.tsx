import React from 'react';
import { Authenticated, Unauthenticated, useQuery } from 'convex/react';
import { api } from '@convex/_generated/api';
import { SignInForm } from '@/components/SignInForm';
import { SignOutButton } from '@/components/SignOutButton';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Gift, Coffee, Star, History, ArrowRightCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
export function LoyaltyPage() {
  const user = useQuery(api.auth.loggedInUser);
  const stamps = 6; // Mock stamp count
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-top-4 duration-500">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-espresso tracking-tight">Your Rewards</h1>
        <SignOutButton />
      </div>
      <Unauthenticated>
        <div className="bg-white p-8 rounded-4xl shadow-organic space-y-6 text-center">
          <div className="w-16 h-16 bg-matcha/10 text-matcha rounded-full flex items-center justify-center mx-auto">
            <Star size={32} />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-espresso">Join Sahabat Club</h2>
            <p className="text-espresso/60 max-w-xs mx-auto">Collect stamps on every coffee and get your 10th cup for free.</p>
          </div>
          <SignInForm />
        </div>
      </Unauthenticated>
      <Authenticated>
        <div className="space-y-8">
          {/* Main Loyalty Card */}
          <Card className="bg-matcha border-none rounded-4xl shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Coffee size={120} strokeWidth={1} />
            </div>
            <CardContent className="p-8 text-white space-y-6 relative z-10">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <span className="text-xs font-black uppercase tracking-widest opacity-80">Sahabat Gold Member</span>
                  <h2 className="text-2xl font-bold">{user?.email?.split('@')[0] || 'Member'}</h2>
                </div>
                <div className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-sm">Since 2023</div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-sm font-bold">
                  <span>Stamp Progress</span>
                  <span>{stamps} / 10 Stamps</span>
                </div>
                <Progress value={(stamps / 10) * 100} className="h-3 bg-white/20" />
                <p className="text-[10px] uppercase font-bold tracking-widest opacity-80">4 more for a free Gayo V60</p>
              </div>
              <div className="grid grid-cols-5 gap-2 pt-2">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div 
                    key={i} 
                    className={`aspect-square rounded-lg flex items-center justify-center ${i < stamps ? 'bg-white text-matcha' : 'bg-white/10 border border-white/20'}`}
                  >
                    {i < stamps ? <Star size={16} fill="currentColor" /> : <span className="text-[10px] font-bold opacity-30">{i + 1}</span>}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          {/* Favorites List */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 px-1">
              <History size={20} className="text-matcha" />
              <h3 className="text-xl font-bold text-espresso">Favorite Orders</h3>
            </div>
            <div className="space-y-3">
              {[
                { name: 'Morning Perk', items: 'Coconut Latte, Vegan Pandan', price: '77k' },
                { name: 'Ubud Focus', items: 'Cold Brew, Butter Croissant', price: '70k' },
              ].map((fav, i) => (
                <div key={i} className="bg-white p-5 rounded-3xl shadow-organic flex items-center justify-between group hover:bg-matcha/5 transition-colors cursor-pointer">
                  <div className="space-y-1">
                    <h4 className="font-bold text-espresso">{fav.name}</h4>
                    <p className="text-xs text-espresso/40 font-medium">{fav.items}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-black text-matcha">{fav.price}</span>
                    <ArrowRightCircle size={24} className="text-espresso/10 group-hover:text-matcha transition-colors" />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-espresso text-white p-6 rounded-3xl flex items-center justify-between gap-4">
            <div className="space-y-1">
              <h4 className="font-bold">Eco Bonus</h4>
              <p className="text-[10px] text-white/60 leading-tight">Bring your own tumbler and get double stamps on every order.</p>
            </div>
            <Gift className="text-matcha shrink-0" size={32} />
          </div>
        </div>
      </Authenticated>
    </div>
  );
}