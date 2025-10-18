import { siteContent } from '@/data/mockData';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-kasumba-light">
      {/* Header */}
      <div className="bg-kasumba-dark text-kasumba-light py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl text-kasumba-light/80 max-w-2xl mx-auto">
            Get in touch with us. We'd love to hear from you!
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div>
            <h2 className="text-3xl font-bold text-kasumba-dark mb-8">Get in Touch</h2>
            
            <div className="space-y-6 mb-8">
              <div className="flex items-start space-x-4">
                <div className="bg-kasumba-dark/10 p-3 rounded-full flex-shrink-0">
                  <MapPin className="h-6 w-6 text-kasumba-dark" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-kasumba-dark mb-1">Address</h3>
                  <p className="text-kasumba-dark/70">
                    {siteContent.location.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-kasumba-dark/10 p-3 rounded-full flex-shrink-0">
                  <Phone className="h-6 w-6 text-kasumba-dark" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-kasumba-dark mb-1">Phone</h3>
                  <p className="text-kasumba-dark/70">
                    {siteContent.location.phone}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-kasumba-dark/10 p-3 rounded-full flex-shrink-0">
                  <Mail className="h-6 w-6 text-kasumba-dark" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-kasumba-dark mb-1">Email</h3>
                  <p className="text-kasumba-dark/70">
                    {siteContent.location.email}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-kasumba-dark/10 p-3 rounded-full flex-shrink-0">
                  <Clock className="h-6 w-6 text-kasumba-dark" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-kasumba-dark mb-1">Opening Hours</h3>
                  <div className="text-kasumba-dark/70">
                    <p>Monday - Friday: {siteContent.location.hours.weekdays}</p>
                    <p>Saturday - Sunday: {siteContent.location.hours.weekends}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div>
              <h3 className="text-lg font-semibold text-kasumba-dark mb-4">Follow Us</h3>
              <div className="flex space-x-4">
                <a 
                  href={siteContent.social.instagram} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-kasumba-dark/10 p-3 rounded-full hover:bg-kasumba-dark hover:text-kasumba-light transition-colors"
                >
                  <Instagram className="h-6 w-6" />
                </a>
                <a 
                  href={siteContent.social.facebook} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-kasumba-dark/10 p-3 rounded-full hover:bg-kasumba-dark hover:text-kasumba-light transition-colors"
                >
                  <Facebook className="h-6 w-6" />
                </a>
                <a 
                  href={siteContent.social.twitter} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-kasumba-dark/10 p-3 rounded-full hover:bg-kasumba-dark hover:text-kasumba-light transition-colors"
                >
                  <Twitter className="h-6 w-6" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <Card className="bg-white border-kasumba-cream">
              <CardHeader>
                <CardTitle className="text-2xl text-kasumba-dark">Send us a Message</CardTitle>
                <CardDescription className="text-kasumba-dark/70">
                  We'll get back to you as soon as possible
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-kasumba-dark mb-2">
                        First Name
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        className="w-full px-4 py-3 border border-kasumba-cream rounded-lg focus:ring-2 focus:ring-kasumba-dark focus:border-transparent"
                        placeholder="Your first name"
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-kasumba-dark mb-2">
                        Last Name
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        className="w-full px-4 py-3 border border-kasumba-cream rounded-lg focus:ring-2 focus:ring-kasumba-dark focus:border-transparent"
                        placeholder="Your last name"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-kasumba-dark mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="w-full px-4 py-3 border border-kasumba-cream rounded-lg focus:ring-2 focus:ring-kasumba-dark focus:border-transparent"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-kasumba-dark mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      className="w-full px-4 py-3 border border-kasumba-cream rounded-lg focus:ring-2 focus:ring-kasumba-dark focus:border-transparent"
                      placeholder="What's this about?"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-kasumba-dark mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      className="w-full px-4 py-3 border border-kasumba-cream rounded-lg focus:ring-2 focus:ring-kasumba-dark focus:border-transparent"
                      placeholder="Tell us more..."
                    />
                  </div>

                  <Button 
                    type="submit"
                    className="w-full bg-kasumba-dark hover:bg-kasumba-dark/90 text-kasumba-light py-3 text-lg font-semibold rounded-lg"
                  >
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
