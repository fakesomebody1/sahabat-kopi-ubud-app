import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Home, Coffee, Heart, BookOpen, MapPin, ShoppingBag } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCartStore } from '@/store/useCartStore';
const navItems = [
  { label: 'Home', path: '/', icon: Home },
  { label: 'Menu', path: '/menu', icon: Coffee },
  { label: 'Loyalty', path: '/loyalty', icon: Heart },
  { label: 'Story', path: '/story', icon: BookOpen },
  { label: 'Contact', path: '/contact', icon: MapPin },
];
export function MobileFirstLayout() {
  const { pathname } = useLocation();
  const cartItems = useCartStore(s => s.items);
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 flex-col fixed inset-y-0 bg-white border-r border-border p-6 gap-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-espresso flex items-center justify-center">
            <Coffee className="text-bamboo w-6 h-6" />
          </div>
          <span className="font-bold text-xl text-espresso tracking-tight">Sahabat Ubud</span>
        </div>
        <nav className="flex flex-col gap-2">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all",
                pathname === item.path 
                  ? "bg-matcha text-white shadow-organic" 
                  : "text-espresso/60 hover:bg-matcha/10 hover:text-espresso"
              )}
            >
              <item.icon size={20} />
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      {/* Main Content Area */}
      <main className="flex-1 md:ml-64 relative pb-24 md:pb-8">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 md:py-10">
          <Outlet />
        </div>
      </main>
      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-lg border-t border-border z-50 px-2 py-3">
        <div className="flex justify-around items-center max-w-lg mx-auto">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex flex-col items-center gap-1 min-w-[64px] transition-all",
                pathname === item.path ? "text-matcha scale-110" : "text-espresso/40"
              )}
            >
              <item.icon size={24} strokeWidth={pathname === item.path ? 2.5 : 2} />
              <span className="text-[10px] font-bold uppercase tracking-wider">{item.label}</span>
            </Link>
          ))}
          {/* Mobile Cart Floating Visual Hint (Optional, integrated in Nav usually) */}
        </div>
      </nav>
    </div>
  );
}