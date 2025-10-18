import { coffeeBeans } from '@/data/mockData';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Package, ShoppingCart } from 'lucide-react';

export default function CoffeeBeansPage() {
  const getRoastColor = (roast: string) => {
    switch (roast) {
      case 'light': return 'bg-yellow-200 text-yellow-800';
      case 'medium': return 'bg-orange-200 text-orange-800';
      case 'dark': return 'bg-red-200 text-red-800';
      default: return 'bg-gray-200 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-kasumba-light">
      {/* Header */}
      <div className="bg-kasumba-dark text-kasumba-light py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Premium Coffee Beans</h1>
          <p className="text-xl text-kasumba-light/80 max-w-2xl mx-auto">
            Discover our carefully selected single-origin beans from the world's finest coffee regions
          </p>
        </div>
      </div>

      {/* Coffee Beans Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {coffeeBeans.map((bean) => (
            <Card key={bean.id} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-white border-kasumba-light">
              <div className="relative overflow-hidden rounded-t-lg">
                <div className="aspect-square bg-gradient-to-br from-kasumba-brown/20 to-kasumba-brown/40 flex items-center justify-center">
                  <div className="text-6xl">☕</div>
                </div>
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getRoastColor(bean.roast)}`}>
                    {bean.roast.charAt(0).toUpperCase() + bean.roast.slice(1)} Roast
                  </span>
                </div>
              </div>
              
              <CardHeader className="pb-3">
                <CardTitle className="text-xl text-kasumba-dark group-hover:text-kasumba-brown transition-colors">
                  {bean.name}
                </CardTitle>
                <div className="flex items-center text-kasumba-dark/70">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span className="text-sm">{bean.origin}</span>
                </div>
                <CardDescription className="text-kasumba-dark/70">
                  {bean.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="pt-0">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center text-kasumba-dark/70">
                    <Package className="h-4 w-4 mr-1" />
                    <span className="text-sm">{bean.weight}</span>
                  </div>
                  <span className="text-2xl font-bold text-kasumba-dark">
                    Rp {bean.price.toLocaleString('id-ID')}
                  </span>
                </div>
                
                <Button 
                  className="w-full bg-kasumba-dark hover:bg-kasumba-dark/90 text-kasumba-light rounded-full"
                >
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Add to Cart
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="bg-white p-8 rounded-2xl shadow-lg max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-kasumba-dark mb-4">
              Why Choose Our Coffee Beans?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl mb-2">🌱</div>
                <h4 className="font-semibold text-kasumba-dark mb-2">Sustainable Sourcing</h4>
                <p className="text-kasumba-dark/70 text-sm">Direct trade with ethical farmers</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">🔥</div>
                <h4 className="font-semibold text-kasumba-dark mb-2">Fresh Roasted</h4>
                <p className="text-kasumba-dark/70 text-sm">Roasted in small batches daily</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">⭐</div>
                <h4 className="font-semibold text-kasumba-dark mb-2">Premium Quality</h4>
                <p className="text-kasumba-dark/70 text-sm">Hand-picked for exceptional flavor</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
