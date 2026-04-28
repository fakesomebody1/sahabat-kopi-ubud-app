import React from 'react';
import { MapPin, Phone, MessageCircle, Instagram, HelpCircle, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
export function ContactPage() {
  const openWhatsApp = () => {
    window.open('https://wa.me/1234567890', '_blank');
  };
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-espresso tracking-tight">Visit Us</h1>
        <p className="text-espresso/60 font-medium italic">Located near the heart of Ubud's Monkey Forest.</p>
      </div>
      {/* Map Embed Container */}
      <div className="w-full h-64 rounded-4xl overflow-hidden shadow-organic bg-espresso/5 border-4 border-white">
        <iframe 
          title="Sahabat Kopi Ubud Map"
          width="100%" 
          height="100%" 
          frameBorder="0" 
          style={{ border: 0 }}
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3945.89234856012!2d115.2616223!3d-8.5068536!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd23d4062085759%3A0x63334e9e03d4063!2sUbud%20Monkey%20Forest!5e0!3m2!1sen!2sid!4v1700000000000"
          allowFullScreen
        />
      </div>
      {/* Contact Channels */}
      <div className="grid grid-cols-1 gap-3">
        <Button 
          onClick={openWhatsApp}
          className="h-16 rounded-2xl bg-matcha hover:bg-matcha-dark shadow-organic flex items-center justify-between px-6"
        >
          <div className="flex items-center gap-4">
            <MessageCircle size={24} />
            <div className="text-left">
              <span className="block font-bold">WhatsApp Chat</span>
              <span className="text-[10px] opacity-80 uppercase font-black tracking-widest">Fast Response</span>
            </div>
          </div>
          <ChevronRight size={20} />
        </Button>
        <div className="grid grid-cols-2 gap-3">
          <Button 
            variant="outline"
            className="h-16 rounded-2xl bg-white border-none shadow-organic flex flex-col items-center justify-center gap-1 group hover:bg-espresso hover:text-white transition-all"
          >
            <Phone size={20} className="text-matcha group-hover:text-white" />
            <span className="text-xs font-bold">Call Cafe</span>
          </Button>
          <Button 
            variant="outline"
            className="h-16 rounded-2xl bg-white border-none shadow-organic flex flex-col items-center justify-center gap-1 group hover:bg-espresso hover:text-white transition-all"
          >
            <Instagram size={20} className="text-matcha group-hover:text-white" />
            <span className="text-xs font-bold">@SahabatUbud</span>
          </Button>
        </div>
      </div>
      {/* FAQ Section */}
      <div className="space-y-6 pt-4">
        <div className="flex items-center gap-2 px-1">
          <HelpCircle size={20} className="text-matcha" />
          <h3 className="text-xl font-bold text-espresso">Common Questions</h3>
        </div>
        <Accordion type="single" collapsible className="space-y-3">
          <AccordionItem value="wifi" className="border-none bg-white rounded-2xl px-5 shadow-organic">
            <AccordionTrigger className="hover:no-underline font-bold text-espresso py-4">High-speed Wi-Fi available?</AccordionTrigger>
            <AccordionContent className="text-espresso/60 font-medium">
              Yes, we provide 100Mbps fiber optics for digital nomads. Ask our baristas for the Sahabat-Guest password.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="vegan" className="border-none bg-white rounded-2xl px-5 shadow-organic">
            <AccordionTrigger className="hover:no-underline font-bold text-espresso py-4">Are there vegan options?</AccordionTrigger>
            <AccordionContent className="text-espresso/60 font-medium">
              Absolutely. We offer homemade coconut and almond milk for all coffees, plus a range of Balinese vegan cakes.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="parking" className="border-none bg-white rounded-2xl px-5 shadow-organic">
            <AccordionTrigger className="hover:no-underline font-bold text-espresso py-4">Where can I park?</AccordionTrigger>
            <AccordionContent className="text-espresso/60 font-medium">
              Free motorcycle parking is available directly in front of the cafe. Car parking is 50m away at the Monkey Forest Central.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
      <div className="p-6 bg-bamboo-dark rounded-4xl text-center space-y-1">
        <MapPin className="mx-auto text-espresso mb-2" size={24} />
        <h4 className="font-bold text-espresso">Jl. Monkey Forest No. 12</h4>
        <p className="text-xs text-espresso/40 font-bold uppercase tracking-widest">Ubud, Gianyar, Bali 80571</p>
      </div>
    </div>
  );
}