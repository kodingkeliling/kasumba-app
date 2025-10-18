import { menuCategories } from '@/data/mockData';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ShoppingCart } from 'lucide-react';

export default function MenuPage() {
  return (
    <div className="min-h-screen bg-kasumba-light">
      {/* Header */}
      <div className="bg-kasumba-dark text-kasumba-light py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Our Menu</h1>
          <p className="text-xl text-kasumba-light/80 max-w-2xl mx-auto">
            Discover our carefully crafted selection of coffee, food, and beverages
          </p>
        </div>
      </div>

      {/* Menu Categories */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {menuCategories.map((category) => (
          <div key={category.id} className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-kasumba-dark mb-4">
                {category.name}
              </h2>
              <p className="text-lg text-kasumba-dark/70 max-w-2xl mx-auto">
                {category.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.products.map((product) => (
                <Card key={product.id} className="group hover:shadow-lg transition-all duration-300 bg-white border-kasumba-cream">
                  <div className="aspect-square bg-kasumba-cream flex items-center justify-center rounded-t-lg">
                    <div className="text-6xl text-kasumba-dark/20">
                      {product.category === 'coffee' && '☕'}
                      {product.category === 'food' && '🥪'}
                      {product.category === 'beverage' && '🥤'}
                      {product.category === 'dessert' && '🍰'}
                    </div>
                  </div>
                  
                  <CardHeader className="pb-3">
                    <CardTitle className="text-xl text-kasumba-dark group-hover:text-kasumba-brown transition-colors">
                      {product.name}
                    </CardTitle>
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
          </div>
        ))}
      </div>
    </div>
  );
}
