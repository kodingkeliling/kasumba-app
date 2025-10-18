'use client';

import { siteContent } from '@/data/mockData';
import { Coffee, MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-kasumba-dark text-kasumba-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <Coffee className="h-8 w-8 text-kasumba-gold" />
              <span className="text-2xl font-bold">Kasumba Coffee</span>
            </div>
            <p className="text-kasumba-light/70 mb-6 leading-relaxed">
              Experience exceptional coffee crafted with passion and served with love. 
              Join us in celebrating the art of coffee.
            </p>
            <div className="flex space-x-4">
              <a 
                href={siteContent.social.instagram} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-kasumba-light/70 hover:text-kasumba-gold transition-colors"
              >
                <Instagram className="h-6 w-6" />
              </a>
              <a 
                href={siteContent.social.facebook} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-kasumba-light/70 hover:text-kasumba-gold transition-colors"
              >
                <Facebook className="h-6 w-6" />
              </a>
              <a 
                href={siteContent.social.twitter} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-kasumba-light/70 hover:text-kasumba-gold transition-colors"
              >
                <Twitter className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-kasumba-light/70 hover:text-kasumba-gold transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/menu" className="text-kasumba-light/70 hover:text-kasumba-gold transition-colors">
                  Menu
                </Link>
              </li>
              <li>
                <Link href="/coffee-beans" className="text-kasumba-light/70 hover:text-kasumba-gold transition-colors">
                  Coffee Beans
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-kasumba-light/70 hover:text-kasumba-gold transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-kasumba-light/70 hover:text-kasumba-gold transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-kasumba-gold mt-0.5 flex-shrink-0" />
                <span className="text-kasumba-light/70 text-sm">
                  {siteContent.location.address}
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-kasumba-gold flex-shrink-0" />
                <span className="text-kasumba-light/70 text-sm">
                  {siteContent.location.phone}
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-kasumba-gold flex-shrink-0" />
                <span className="text-kasumba-light/70 text-sm">
                  {siteContent.location.email}
                </span>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Opening Hours</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-kasumba-gold flex-shrink-0" />
                <div>
                  <p className="text-kasumba-light/70 text-sm">Monday - Friday</p>
                  <p className="text-kasumba-gold text-sm font-medium">
                    {siteContent.location.hours.weekdays}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-kasumba-gold flex-shrink-0" />
                <div>
                  <p className="text-kasumba-light/70 text-sm">Saturday - Sunday</p>
                  <p className="text-kasumba-gold text-sm font-medium">
                    {siteContent.location.hours.weekends}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-kasumba-light/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-kasumba-light/70 text-sm">
              © 2024 Kasumba Coffee. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacy" className="text-kasumba-light/70 hover:text-kasumba-gold transition-colors text-sm">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-kasumba-light/70 hover:text-kasumba-gold transition-colors text-sm">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
