import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Target, Palette, Search, MessageCircle, BarChart, ArrowRight, CheckCircle } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <TrendingUp className="w-12 h-12" />,
      title: "Brand Strategy & Positioning",
      description: "Comprehensive brand development that positions your company as the premium choice in your market.",
      features: ["Market Research & Analysis", "Brand Architecture Development", "Competitive Positioning", "Brand Guidelines Creation"],
      price: "Starting at $5,000"
    },
    {
      icon: <Target className="w-12 h-12" />,
      title: "Digital Marketing Campaigns",
      description: "Multi-channel digital campaigns designed to maximize reach, engagement, and conversions.",
      features: ["Campaign Strategy Development", "Multi-Platform Execution", "Performance Optimization", "Real-time Analytics"],
      price: "Starting at $3,000/month"
    },
    {
      icon: <Palette className="w-12 h-12" />,
      title: "Creative Design & Content",
      description: "Premium visual identity and content creation that captures attention and drives action.",
      features: ["Logo & Visual Identity", "Marketing Materials Design", "Content Creation", "Photography & Video"],
      price: "Starting at $2,500"
    },
    {
      icon: <Search className="w-12 h-12" />,
      title: "SEO & Search Marketing",
      description: "Advanced SEO strategies and search marketing to dominate your industry keywords.",
      features: ["Technical SEO Optimization", "Content Strategy", "Link Building", "Local SEO"],
      price: "Starting at $2,000/month"
    },
    {
      icon: <MessageCircle className="w-12 h-12" />,
      title: "Social Media Management",
      description: "Strategic social media presence management to build community and drive engagement.",
      features: ["Content Planning & Creation", "Community Management", "Influencer Partnerships", "Social Advertising"],
      price: "Starting at $1,500/month"
    },
    {
      icon: <BarChart className="w-12 h-12" />,
      title: "Analytics & Optimization",
      description: "Data-driven insights and continuous optimization to maximize your marketing ROI.",
      features: ["Performance Tracking", "Conversion Rate Optimization", "A/B Testing", "Custom Dashboards"],
      price: "Starting at $1,000/month"
    }
  ];

  const processSteps = [
    {
      number: "01",
      title: "Discovery & Strategy",
      description: "We dive deep into your business, market, and objectives to create a tailored strategy."
    },
    {
      number: "02", 
      title: "Creative Development",
      description: "Our team develops compelling creative assets and messaging that resonates with your audience."
    },
    {
      number: "03",
      title: "Implementation & Launch",
      description: "We execute campaigns across multiple channels with precision timing and coordination."
    },
    {
      number: "04",
      title: "Monitor & Optimize",
      description: "Continuous monitoring and optimization ensure maximum performance and ROI."
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-[#ff6a00] via-[#ee0979] to-[#ff6a00] text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Premium Marketing Services
          </h1>
          <p className="text-xl md:text-2xl text-gray-100 max-w-3xl mx-auto">
            Comprehensive marketing solutions designed to accelerate growth and build lasting competitive advantages for ambitious businesses.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our Service Portfolio
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Each service is designed to work independently or as part of an integrated marketing ecosystem tailored to your business needs.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                <div className="text-[#ff6a00] mb-6 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-[#ff6a00] mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="border-t border-gray-200 pt-6">
                  <div className="text-[#ff6a00] font-semibold mb-4">{service.price}</div>
                  <Link 
                    to="/contact" 
                    className="block w-full bg-gradient-to-r from-[#ff6a00] to-[#ee0979] text-white text-center py-3 rounded-full font-medium hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
                  >
                    Get Started
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our Proven Process
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A systematic approach that ensures consistent results and exceeds client expectations every time.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-8">
                  <div className="w-20 h-20 bg-gradient-to-r from-[#ff6a00] to-[#ee0979] rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-2xl font-bold text-white">{step.number}</span>
                  </div>
                  {index < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-10 left-1/2 w-full h-0.5 bg-gradient-to-r from-[#ff6a00] to-[#ee0979] transform -translate-y-1/2"></div>
                  )}
                </div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Industries We Serve
            </h2>
            <p className="text-xl text-gray-600">
              Specialized expertise across diverse industry verticals
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {["Technology", "Healthcare", "Finance", "E-commerce", "Manufacturing", "Professional Services", "Real Estate", "Education", "Hospitality", "Automotive", "Non-Profit", "Startups"].map((industry, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 text-center group">
                <div className="text-sm font-medium text-gray-700 group-hover:text-[#ff6a00] transition-colors">
                  {industry}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#ff6a00] to-[#ee0979] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Accelerate Your Growth?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Let's discuss how our premium marketing services can transform your business and drive sustainable growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-[#ff6a00] px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl inline-flex items-center justify-center"
            >
              Schedule a Consultation
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link
              to="/packages"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-[#ff6a00] transition-all duration-300 inline-flex items-center justify-center"
            >
              View Packages
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;