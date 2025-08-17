import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#203a43] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-[#ff6a00] to-[#ee0979] rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">Future Culture</span>
            </Link>
            <p className="text-gray-300 mb-4">
              Transforming businesses through innovative marketing strategies and premium branding solutions.
            </p>
            <div className="flex space-x-4">
              <Facebook className="w-5 h-5 text-gray-300 hover:text-[#ff6a00] cursor-pointer transition-colors" />
              <Twitter className="w-5 h-5 text-gray-300 hover:text-[#ff6a00] cursor-pointer transition-colors" />
              <Linkedin className="w-5 h-5 text-gray-300 hover:text-[#ff6a00] cursor-pointer transition-colors" />
              <Instagram className="w-5 h-5 text-gray-300 hover:text-[#ff6a00] cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-300 hover:text-[#ff6a00] transition-colors">About Us</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-[#ff6a00] transition-colors">Services</Link></li>
              <li><Link to="/packages" className="text-gray-300 hover:text-[#ff6a00] transition-colors">Packages</Link></li>
              <li><Link to="/portfolio" className="text-gray-300 hover:text-[#ff6a00] transition-colors">Portfolio</Link></li>
              <li><Link to="/blog" className="text-gray-300 hover:text-[#ff6a00] transition-colors">Blog</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li><span className="text-gray-300">Brand Strategy</span></li>
              <li><span className="text-gray-300">Digital Marketing</span></li>
              <li><span className="text-gray-300">Content Creation</span></li>
              <li><span className="text-gray-300">Social Media</span></li>
              <li><span className="text-gray-300">SEO Optimization</span></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-[#ff6a00]" />
                <span className="text-gray-300">hello@futureculture.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-[#ff6a00]" />
                <span className="text-gray-300">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-[#ff6a00]" />
                <span className="text-gray-300">New York, NY</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-600 mt-8 pt-8 text-center">
          <p className="text-gray-300">
            © 2024 Future Culture. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;