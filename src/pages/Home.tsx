import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, Target, Zap, Star, Users, Award } from 'lucide-react';

const Home = () => {
  const features = [
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Growth Strategy",
      description: "Data-driven approaches to accelerate your business growth and market presence."
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Targeted Marketing",
      description: "Precision marketing campaigns that reach your ideal customers at the right time."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Brand Innovation",
      description: "Creative branding solutions that make your business stand out in competitive markets."
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      company: "TechStart Inc.",
      content: "Future Culture transformed our brand identity and doubled our lead generation within 3 months.",
      rating: 5
    },
    {
      name: "Michael Chen",
      company: "Global Solutions LLC",
      content: "Their strategic approach to digital marketing delivered exceptional ROI for our B2B campaigns.",
      rating: 5
    },
    {
      name: "Emily Rodriguez",
      company: "Creative Ventures",
      content: "Professional, innovative, and results-driven. They truly understand modern marketing.",
      rating: 5
    }
  ];

  const blogPosts = [
    {
      title: "The Future of Digital Marketing in 2024",
      excerpt: "Explore the latest trends and technologies shaping the marketing landscape.",
      date: "Dec 15, 2024",
      image: "https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      title: "Building a Premium Brand Identity",
      excerpt: "Essential strategies for creating a luxury brand that resonates with your target audience.",
      date: "Dec 10, 2024",
      image: "https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      title: "ROI-Driven Marketing Campaigns",
      excerpt: "How to measure and optimize your marketing investments for maximum returns.",
      date: "Dec 5, 2024",
      image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-[#ff6a00] via-[#ee0979] to-[#ff6a00] text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Transform Your Business with
            <span className="block bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
              Premium Marketing
            </span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-100 max-w-3xl mx-auto">
            We help corporate leaders and SME owners build powerful brands and drive sustainable growth through innovative marketing strategies.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-[#ff6a00] px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl"
            >
              Start Your Transformation
              <ArrowRight className="inline-block ml-2 w-5 h-5" />
            </Link>
            <Link
              to="/portfolio"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-[#ff6a00] transition-all duration-300"
            >
              View Our Work
            </Link>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose Future Culture?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We combine strategic thinking with creative execution to deliver marketing solutions that drive real business results.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                <div className="text-[#ff6a00] mb-6 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="group">
              <div className="text-4xl font-bold text-[#ff6a00] mb-2 group-hover:scale-110 transition-transform duration-300">500+</div>
              <div className="text-gray-600">Successful Projects</div>
            </div>
            <div className="group">
              <div className="text-4xl font-bold text-[#ff6a00] mb-2 group-hover:scale-110 transition-transform duration-300">98%</div>
              <div className="text-gray-600">Client Satisfaction</div>
            </div>
            <div className="group">
              <div className="text-4xl font-bold text-[#ff6a00] mb-2 group-hover:scale-110 transition-transform duration-300">250%</div>
              <div className="text-gray-600">Average ROI Increase</div>
            </div>
            <div className="group">
              <div className="text-4xl font-bold text-[#ff6a00] mb-2 group-hover:scale-110 transition-transform duration-300">50+</div>
              <div className="text-gray-600">Team Experts</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-600">
              Don't just take our word for it - hear from business leaders who've transformed their companies with us.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-[#ff6a00] fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">"{testimonial.content}"</p>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-[#ff6a00] text-sm">{testimonial.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Latest Marketing Insights
            </h2>
            <p className="text-xl text-gray-600">
              Stay ahead of the curve with our expert analysis and industry insights.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <article key={index} className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden">
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="text-sm text-[#ff6a00] mb-2">{post.date}</div>
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-[#ff6a00] transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{post.excerpt}</p>
                  <Link 
                    to="/blog" 
                    className="text-[#ff6a00] font-medium hover:text-[#ee0979] transition-colors inline-flex items-center"
                  >
                    Read More <ArrowRight className="ml-1 w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#ff6a00] to-[#ee0979] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join hundreds of successful businesses who've accelerated their growth with our premium marketing solutions.
          </p>
          <Link
            to="/contact"
            className="bg-white text-[#ff6a00] px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl inline-flex items-center"
          >
            Get Your Free Strategy Session
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;