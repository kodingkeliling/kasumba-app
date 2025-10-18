'use client';

import { featuredProducts } from '@/data/mockData';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Star, ShoppingCart } from 'lucide-react';
import Image from 'next/image';

export default function FeaturedProducts() {
  return (
    <section className="py-20 bg-kasumba-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-kasumba-dark mb-4">
            Featured Products
          </h2>
          <p className="text-xl text-kasumba-dark/70 max-w-2xl mx-auto">
            Discover our most popular items, carefully crafted to perfection
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
            <Card key={product.id} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-white border-kasumba-cream">
              <div className="relative overflow-hidden rounded-t-lg">
                <div className="aspect-square bg-kasumba-cream flex items-center justify-center">
                  <div className="text-6xl text-kasumba-dark/20">
                    {product.category === 'coffee' && '☕'}
                    {product.category === 'food' && '🥪'}
                    {product.category === 'beverage' && '🥤'}
                    {product.category === 'dessert' && '🍰'}
                  </div>
                </div>
                <div className="absolute top-4 right-4 bg-kasumba-gold text-white px-2 py-1 rounded-full text-sm font-semibold">
                  Featured
                </div>
              </div>
              
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl text-kasumba-dark group-hover:text-kasumba-brown transition-colors">
                    {product.name}
                  </CardTitle>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-kasumba-gold fill-current" />
                    <span className="text-sm text-kasumba-dark/70 ml-1">4.8</span>
                  </div>
                </div>
                <CardDescription className="text-kasumba-dark/70">
                  {product.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="pt-0">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-kasumba-dark">
                    Rp {product.price.toLocaleString('id-ID')}
                  </span>
                  <Button 
                    size="sm" 
                    className="bg-kasumba-dark hover:bg-kasumba-dark/90 text-kasumba-light rounded-full px-6"
                  >
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Order
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button 
            variant="outline" 
            size="lg"
            className="border-kasumba-dark text-kasumba-dark hover:bg-kasumba-dark hover:text-kasumba-light px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300"
          >
            View Full Menu
          </Button>
        </div>
      </div>
    </section>
  );
}
