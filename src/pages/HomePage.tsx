import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Coffee, MapPin, Gift, Clock, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useQuery } from 'convex/react';
import { api } from '@convex/_generated/api';
export function HomePage() {
  const navigate = useNavigate();
  const user = useQuery(api.auth.loggedInUser);
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Welcome Header */}
      <div className="space-y-1">
        <h1 className="text-3xl font-bold text-espresso tracking-tight">
          Suksma, {user?.name || 'Friend'}!
        </h1>
        <p className="text-espresso/60 font-medium">Coffee culture in the heart of Ubud.</p>
      </div>
      {/* Hero Card */}
      <div className="relative group overflow-hidden rounded-3xl aspect-[16/10] shadow-organic">
        <img 
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=1200" 
          alt="Sahabat Kopi Ubud Interior" 
          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent flex flex-col justify-end p-6">
          <Badge className="w-fit mb-3 bg-matcha hover:bg-matcha border-none">Promoting Local Beans</Badge>
          <h2 className="text-white text-2xl font-bold mb-2">Morning in Ubud Bliss</h2>
          <p className="text-white/80 text-sm font-medium">Enjoy our signature Gayo coffee with a free croissant today.</p>
        </div>
      </div>
      {/* Quick Action Grid */}
      <div className="grid grid-cols-2 gap-4">
        <Button 
          onClick={() => navigate('/menu')}
          variant="outline" 
          className="h-auto flex-col items-start p-5 rounded-2xl bg-white border-none shadow-organic gap-3 hover:bg-matcha/5 transition-all"
        >
          <div className="w-10 h-10 rounded-xl bg-matcha/10 flex items-center justify-center text-matcha">
            <Coffee size={24} />
          </div>
          <div className="text-left">
            <span className="block font-bold text-espresso">Order Now</span>
            <span className="text-xs text-espresso/40">Pick-up or Dine-in</span>
          </div>
        </Button>
        <Button 
          onClick={() => navigate('/loyalty')}
          variant="outline" 
          className="h-auto flex-col items-start p-5 rounded-2xl bg-white border-none shadow-organic gap-3 hover:bg-espresso/5 transition-all"
        >
          <div className="w-10 h-10 rounded-xl bg-espresso/5 flex items-center justify-center text-espresso">
            <Gift size={24} />
          </div>
          <div className="text-left">
            <span className="block font-bold text-espresso">Rewards</span>
            <span className="text-xs text-espresso/40">6/10 Stamps collected</span>
          </div>
        </Button>
      </div>
      {/* Status Card */}
      <Card className="rounded-2xl border-none shadow-organic overflow-hidden">
        <CardContent className="p-0">
          <div className="flex items-center gap-4 p-5 bg-matcha/10">
            <div className="w-12 h-12 rounded-full bg-matcha flex items-center justify-center text-white shrink-0">
              <Clock size={24} />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-espresso">Open Now</h3>
              <p className="text-xs text-espresso/60 font-medium">Closes at 10:00 PM • Ubud Center</p>
            </div>
            <Button variant="ghost" size="icon" className="text-matcha" onClick={() => navigate('/contact')}>
              <ArrowRight size={20} />
            </Button>
          </div>
        </CardContent>
      </Card>
      {/* Recommendations */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-espresso px-1">Staff Favorites</h3>
        <div className="flex gap-4 overflow-x-auto pb-4 -mx-1 px-1 scrollbar-hide">
          {[
            { name: 'Iced Coconut Latte', price: '45k', img: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=400&q=80' },
            { name: 'Ubud Matcha', price: '40k', img: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=400&q=80' },
            { name: 'Balinese Brownie', price: '35k', img: 'https://images.unsplash.com/photo-1530610476181-d83430b64dcd?w=400&q=80' }
          ].map((item, i) => (
            <div key={i} className="min-w-[200px] bg-white rounded-2xl shadow-organic p-3 space-y-3">
              <img src={item.img} className="w-full aspect-square object-cover rounded-xl" alt={item.name} />
              <div>
                <h4 className="font-bold text-espresso text-sm">{item.name}</h4>
                <p className="text-matcha font-bold text-sm">{item.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}