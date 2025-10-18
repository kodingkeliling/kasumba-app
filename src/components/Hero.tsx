'use client';

import { siteContent } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { ArrowRight, Coffee, Heart } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-kasumba-cream to-kasumba-light">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23363636' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl font-bold text-kasumba-dark mb-6 leading-tight">
            {siteContent.hero.title}
          </h1>
          
          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-kasumba-brown mb-4 font-medium">
            {siteContent.hero.subtitle}
          </p>
          
          {/* Description */}
          <p className="text-lg md:text-xl text-kasumba-dark/80 mb-8 max-w-2xl mx-auto leading-relaxed">
            {siteContent.hero.description}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              className="bg-kasumba-dark hover:bg-kasumba-dark/90 text-kasumba-light px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 hover:scale-105"
            >
              {siteContent.hero.ctaText}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              className="border-kasumba-dark text-kasumba-dark hover:bg-kasumba-dark hover:text-kasumba-light px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300"
            >
              View Our Story
            </Button>
          </div>

          {/* Features */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="flex flex-col items-center text-center">
              <div className="bg-kasumba-dark/10 p-4 rounded-full mb-4">
                <Coffee className="h-8 w-8 text-kasumba-dark" />
              </div>
              <h3 className="text-lg font-semibold text-kasumba-dark mb-2">Premium Beans</h3>
              <p className="text-kasumba-dark/70">Sourced from the finest coffee regions worldwide</p>
            </div>
            
            <div className="flex flex-col items-center text-center">
              <div className="bg-kasumba-dark/10 p-4 rounded-full mb-4">
                <Heart className="h-8 w-8 text-kasumba-dark" />
              </div>
              <h3 className="text-lg font-semibold text-kasumba-dark mb-2">Crafted with Love</h3>
              <p className="text-kasumba-dark/70">Every cup is prepared with passion and expertise</p>
            </div>
            
            <div className="flex flex-col items-center text-center">
              <div className="bg-kasumba-dark/10 p-4 rounded-full mb-4">
                <Coffee className="h-8 w-8 text-kasumba-dark" />
              </div>
              <h3 className="text-lg font-semibold text-kasumba-dark mb-2">Fresh Daily</h3>
              <p className="text-kasumba-dark/70">Roasted in-house for the perfect flavor profile</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-kasumba-dark rounded-full flex justify-center">
          <div className="w-1 h-3 bg-kasumba-dark rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}
