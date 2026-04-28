import React from 'react';
import { BookOpen, Leaf, Recycle, Map, Globe } from 'lucide-react';
export function StoryPage() {
  return (
    <div className="space-y-12 animate-in fade-in duration-700 pb-12">
      <div className="space-y-3">
        <h1 className="text-4xl font-bold text-espresso tracking-tight">Our Story</h1>
        <p className="text-espresso/60 font-medium leading-relaxed">
          More than just coffee, we are a community dedicated to the preservation of Balinese heritage and nature.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-4">
          <img src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=500&q=80" className="rounded-3xl aspect-[3/4] object-cover shadow-organic" alt="Coffee beans" />
          <div className="p-4 bg-white rounded-3xl shadow-organic space-y-2">
            <div className="flex items-center gap-2 text-matcha font-bold text-sm">
              <Leaf size={16} />
              <span>Gayo Region</span>
            </div>
            <p className="text-xs text-espresso font-medium italic">"Sourced directly from farmers in the Sumatra highlands."</p>
          </div>
        </div>
        <div className="space-y-4 pt-12">
          <img src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=500&q=80" className="rounded-3xl aspect-[3/4] object-cover shadow-organic" alt="Ubud landscape" />
          <div className="p-4 bg-matcha text-white rounded-3xl shadow-organic space-y-2">
            <div className="flex items-center gap-2 font-bold text-sm">
              <Recycle size={16} />
              <span>Zero Plastic</span>
            </div>
            <p className="text-[10px] font-medium leading-tight">Since 2023, we've eliminated all single-use plastics from our cafe operations.</p>
          </div>
        </div>
      </div>
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-espresso px-1">Since 2023</h2>
        <div className="prose prose-sm text-espresso/80 leading-relaxed space-y-4">
          <p>
            Sahabat Kopi Ubud was born out of a deep respect for the Balinese "Subak" irrigation system and the local agricultural cycle. 
            We believe that every cup tells a story of the soil, the rainfall, and the hands that nurtured the beans.
          </p>
          <div className="flex gap-4 items-center bg-white p-6 rounded-4xl shadow-organic">
            <div className="w-16 h-16 rounded-full bg-espresso/5 flex items-center justify-center shrink-0">
              <Map className="text-espresso" size={24} />
            </div>
            <div>
              <h4 className="font-bold text-espresso">Local First</h4>
              <p className="text-xs text-espresso/60">We prioritize Balinese roasting techniques to preserve traditional flavors.</p>
            </div>
          </div>
          <p>
            Our mission is simple: to create a space where sustainability and luxury coexist. From our bamboo-based interiors 
            to our compostable packaging, every decision is made with the planet in mind.
          </p>
        </div>
      </section>
      <section className="bg-espresso rounded-5xl p-8 text-white text-center space-y-6">
        <Globe className="mx-auto text-matcha" size={48} />
        <h3 className="text-2xl font-bold">The Green Promise</h3>
        <p className="text-sm text-white/60 max-w-xs mx-auto">For every 1,000 cups sold, we donate to local reforestation efforts in Bedugul.</p>
        <div className="pt-4 grid grid-cols-3 gap-2">
          {['Bamboo', 'Gayo', 'Subak'].map((tag) => (
            <span key={tag} className="text-[10px] font-bold uppercase tracking-widest border border-white/20 py-2 rounded-full">
              {tag}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}