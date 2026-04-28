import React, { useState } from 'react';
import { Plus, ShoppingBag, X, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetFooter } from '@/components/ui/sheet';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { useCartStore } from '@/store/useCartStore';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
const MENU_DATA = {
  coffee: [
    { id: 'c1', name: 'Signature Gayo V60', price: 45000, desc: 'Single origin beans from Sumatra.', image: 'https://images.unsplash.com/photo-1544787210-2827250c9ef8?w=200&q=80' },
    { id: 'c2', name: 'Coconut Milk Latte', price: 42000, desc: 'Fresh Balinese coconut milk.', image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=200&q=80' },
    { id: 'c3', name: 'Sahabat Ubud Cold Brew', price: 38000, desc: 'Steeped for 18 hours.', image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=200&q=80' },
  ],
  pastries: [
    { id: 'p1', name: 'Butter Croissant', price: 32000, desc: 'Flaky and buttery delight.', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=200&q=80' },
    { id: 'p2', name: 'Vegan Pandan Cake', price: 35000, desc: 'Locally sourced pandan.', image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=200&q=80' },
  ]
};
export function MenuPage() {
  const addItem = useCartStore(s => s.addItem);
  const items = useCartStore(s => s.items);
  const updateQuantity = useCartStore(s => s.updateQuantity);
  const orderType = useCartStore(s => s.orderType);
  const setOrderType = useCartStore(s => s.setOrderType);
  const tableNumber = useCartStore(s => s.tableNumber);
  const setTableNumber = useCartStore(s => s.setTableNumber);
  const eta = useCartStore(s => s.eta);
  const setEta = useCartStore(s => s.setEta);
  const clearCart = useCartStore(s => s.clearCart);
  const total = items.reduce((acc, i) => acc + (i.price * i.quantity), 0);
  const count = items.reduce((acc, i) => acc + i.quantity, 0);
  const handleCheckout = () => {
    if (orderType === 'dine-in' && !tableNumber) {
      toast.error('Please enter a table number');
      return;
    }
    toast.success('Order placed successfully!', { description: 'We will notify you when it is ready.' });
    clearCart();
  };
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-espresso tracking-tight">Our Menu</h1>
        <Sheet>
          <SheetTrigger asChild>
            <Button className="rounded-full bg-espresso text-white shadow-lg relative h-12 w-12 p-0">
              <ShoppingBag size={20} />
              {count > 0 && (
                <span className="absolute -top-1 -right-1 bg-matcha text-white text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center border-2 border-white">
                  {count}
                </span>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent className="bg-bamboo border-l-0 w-full sm:max-w-md flex flex-col p-0">
            <SheetHeader className="p-6 pb-2">
              <SheetTitle className="text-2xl font-bold text-espresso">Your Order</SheetTitle>
            </SheetHeader>
            <div className="flex-1 overflow-y-auto px-6 space-y-6">
              {items.length === 0 ? (
                <div className="h-40 flex flex-col items-center justify-center text-espresso/40 gap-2">
                  <ShoppingBag size={48} strokeWidth={1} />
                  <p className="font-medium">Your basket is empty</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4 bg-white p-3 rounded-2xl shadow-sm">
                      <img src={item.image} className="w-16 h-16 rounded-xl object-cover" alt={item.name} />
                      <div className="flex-1 space-y-1">
                        <h4 className="font-bold text-espresso text-sm">{item.name}</h4>
                        <p className="text-matcha font-bold text-sm">Rp {(item.price / 1000).toFixed(0)}k</p>
                        <div className="flex items-center gap-3 mt-2">
                          <Button size="icon" variant="outline" className="h-6 w-6 rounded-md" onClick={() => updateQuantity(item.id, -1)}><Minus size={12} /></Button>
                          <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                          <Button size="icon" variant="outline" className="h-6 w-6 rounded-md" onClick={() => updateQuantity(item.id, 1)}><Plus size={12} /></Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {items.length > 0 && (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-espresso/40">Order Type</label>
                    <div className="grid grid-cols-2 gap-2">
                      <Button 
                        variant={orderType === 'dine-in' ? 'default' : 'outline'} 
                        className={cn("rounded-xl h-10", orderType === 'dine-in' ? 'bg-espresso' : 'border-espresso/10')}
                        onClick={() => setOrderType('dine-in')}
                      >Dine-In</Button>
                      <Button 
                        variant={orderType === 'pickup' ? 'default' : 'outline'} 
                        className={cn("rounded-xl h-10", orderType === 'pickup' ? 'bg-espresso' : 'border-espresso/10')}
                        onClick={() => setOrderType('pickup')}
                      >Pick-Up</Button>
                    </div>
                  </div>
                  {orderType === 'dine-in' ? (
                    <Input 
                      placeholder="Table Number (e.g. 12)" 
                      className="rounded-xl h-12 bg-white border-none shadow-sm"
                      value={tableNumber}
                      onChange={(e) => setTableNumber(e.target.value)}
                    />
                  ) : (
                    <Input 
                      placeholder="Pickup ETA (e.g. 15 mins)" 
                      className="rounded-xl h-12 bg-white border-none shadow-sm"
                      value={eta}
                      onChange={(e) => setEta(e.target.value)}
                    />
                  )}
                </div>
              )}
            </div>
            <SheetFooter className="p-6 pt-2 flex-col gap-4 border-t border-espresso/5 bg-white/50">
              <div className="flex justify-between items-center w-full">
                <span className="text-espresso/60 font-medium">Subtotal</span>
                <span className="text-2xl font-bold text-espresso">Rp {(total / 1000).toFixed(0)}k</span>
              </div>
              <Button 
                disabled={items.length === 0}
                onClick={handleCheckout}
                className="w-full bg-matcha hover:bg-matcha-dark text-white rounded-xl h-14 text-lg font-bold shadow-lg shadow-matcha/20"
              >
                Checkout Now
              </Button>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>
      <Tabs defaultValue="coffee" className="w-full">
        <TabsList className="bg-espresso/5 rounded-full p-1 h-auto w-full max-w-sm mb-8">
          <TabsTrigger value="coffee" className="rounded-full px-6 py-2.5 font-bold data-[state=active]:bg-espresso data-[state=active]:text-white">Coffee</TabsTrigger>
          <TabsTrigger value="pastries" className="rounded-full px-6 py-2.5 font-bold data-[state=active]:bg-espresso data-[state=active]:text-white">Pastries</TabsTrigger>
        </TabsList>
        <TabsContent value="coffee" className="space-y-4 animate-in fade-in duration-500">
          {MENU_DATA.coffee.map((item) => (
            <div key={item.id} className="flex gap-4 bg-white p-4 rounded-3xl shadow-organic group">
              <img src={item.image} className="w-24 h-24 rounded-2xl object-cover shrink-0" alt={item.name} />
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-bold text-espresso text-lg">{item.name}</h4>
                  <p className="text-xs text-espresso/40 line-clamp-2">{item.desc}</p>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-matcha font-black">Rp {(item.price / 1000).toFixed(0)}k</span>
                  <Button 
                    size="icon" 
                    className="h-10 w-10 rounded-xl bg-espresso hover:bg-matcha transition-colors"
                    onClick={() => {
                      addItem(item);
                      toast.success(`${item.name} added to cart`);
                    }}
                  >
                    <Plus size={20} />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </TabsContent>
        <TabsContent value="pastries" className="space-y-4 animate-in fade-in duration-500">
          {MENU_DATA.pastries.map((item) => (
            <div key={item.id} className="flex gap-4 bg-white p-4 rounded-3xl shadow-organic">
              <img src={item.image} className="w-24 h-24 rounded-2xl object-cover shrink-0" alt={item.name} />
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-bold text-espresso text-lg">{item.name}</h4>
                  <p className="text-xs text-espresso/40 line-clamp-2">{item.desc}</p>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-matcha font-black">Rp {(item.price / 1000).toFixed(0)}k</span>
                  <Button 
                    size="icon" 
                    className="h-10 w-10 rounded-xl bg-espresso hover:bg-matcha"
                    onClick={() => {
                      addItem(item);
                      toast.success(`${item.name} added to cart`);
                    }}
                  >
                    <Plus size={20} />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}