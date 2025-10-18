import { siteContent } from '@/data/mockData';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Coffee, Leaf, Users } from 'lucide-react';

export default function AboutPage() {
  const icons = {
    Quality: Coffee,
    Sustainability: Leaf,
    Community: Users,
  };

  return (
    <div className="min-h-screen bg-kasumba-light">
      {/* Header */}
      <div className="bg-kasumba-dark text-kasumba-light py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">About Kasumba Coffee</h1>
          <p className="text-xl text-kasumba-light/80 max-w-2xl mx-auto">
            Our story, values, and commitment to exceptional coffee
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
          {/* Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-kasumba-dark mb-6">
              {siteContent.about.title}
            </h2>
            <p className="text-lg text-kasumba-dark/70 mb-8 leading-relaxed">
              {siteContent.about.description}
            </p>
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

        {/* Values Section */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-kasumba-dark text-center mb-12">Our Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {siteContent.about.values.map((value, index) => {
              const IconComponent = icons[value.title as keyof typeof icons];
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300 bg-white border-kasumba-cream">
                  <CardHeader>
                    <div className="bg-kasumba-dark/10 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                      <IconComponent className="h-8 w-8 text-kasumba-dark" />
                    </div>
                    <CardTitle className="text-xl text-kasumba-dark">
                      {value.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-kasumba-dark/70">
                      {value.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Team Section */}
        <div className="bg-white p-8 rounded-2xl shadow-lg">
          <h3 className="text-3xl font-bold text-kasumba-dark text-center mb-8">Meet Our Team</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-24 h-24 bg-kasumba-cream rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">👨‍🍳</span>
              </div>
              <h4 className="font-semibold text-kasumba-dark mb-2">Head Barista</h4>
              <p className="text-kasumba-dark/70 text-sm">Expert in coffee brewing and latte art</p>
            </div>
            <div className="text-center">
              <div className="w-24 h-24 bg-kasumba-cream rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">👩‍💼</span>
              </div>
              <h4 className="font-semibold text-kasumba-dark mb-2">Store Manager</h4>
              <p className="text-kasumba-dark/70 text-sm">Ensuring exceptional customer experience</p>
            </div>
            <div className="text-center">
              <div className="w-24 h-24 bg-kasumba-cream rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">👨‍🌾</span>
              </div>
              <h4 className="font-semibold text-kasumba-dark mb-2">Coffee Sourcer</h4>
              <p className="text-kasumba-dark/70 text-sm">Finding the finest beans from around the world</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
