'use client';

import { siteContent } from '@/data/mockData';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Coffee, Leaf, Users } from 'lucide-react';

export default function About() {
  const icons = {
    Quality: Coffee,
    Sustainability: Leaf,
    Community: Users,
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-kasumba-dark mb-6">
              {siteContent.about.title}
            </h2>
            <p className="text-lg text-kasumba-dark/70 mb-8 leading-relaxed">
              {siteContent.about.description}
            </p>

            {/* Values */}
            <div className="space-y-6">
              {siteContent.about.values.map((value, index) => {
                const IconComponent = icons[value.title as keyof typeof icons];
                return (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="bg-kasumba-dark/10 p-3 rounded-full flex-shrink-0">
                      <IconComponent className="h-6 w-6 text-kasumba-dark" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-kasumba-dark mb-2">
                        {value.title}
                      </h3>
                      <p className="text-kasumba-dark/70">
                        {value.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Image/Visual */}
          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-kasumba-cream to-kasumba-light rounded-2xl flex items-center justify-center">
              <div className="text-center">
                <div className="text-8xl mb-4">☕</div>
                <p className="text-kasumba-dark/50 text-lg">Our Coffee Journey</p>
              </div>
            </div>
            
            {/* Floating Cards */}
            <div className="absolute -top-4 -left-4 bg-white p-4 rounded-lg shadow-lg">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-kasumba-gold rounded-full"></div>
                <span className="text-sm font-semibold text-kasumba-dark">Premium Quality</span>
              </div>
            </div>
            
            <div className="absolute -bottom-4 -right-4 bg-white p-4 rounded-lg shadow-lg">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-kasumba-brown rounded-full"></div>
                <span className="text-sm font-semibold text-kasumba-dark">Ethically Sourced</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
