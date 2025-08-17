import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight, TrendingUp, Search } from 'lucide-react';

const Blog = () => {
  const featuredPost = {
    title: "The Complete Guide to B2B Marketing Transformation in 2024",
    excerpt: "How forward-thinking companies are revolutionizing their marketing strategies to drive sustainable growth in an increasingly competitive landscape.",
    image: "https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=800",
    author: "Alexandra Thompson",
    date: "December 15, 2024",
    readTime: "12 min read",
    category: "Strategy"
  };

  const blogPosts = [
    {
      title: "Building a Premium Brand Identity That Drives Revenue",
      excerpt: "Discover the key elements that separate luxury brands from the competition and learn how to implement these strategies in your business.",
      image: "https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=400",
      author: "Sophia Kim",
      date: "December 12, 2024",
      readTime: "8 min read",
      category: "Branding"
    },
    {
      title: "ROI-Driven Digital Marketing: Measuring What Matters",
      excerpt: "Learn how to track and optimize the metrics that actually impact your bottom line, with real-world examples and actionable frameworks.",
      image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400",
      author: "David Chen",
      date: "December 10, 2024",
      readTime: "10 min read",
      category: "Analytics"
    },
    {
      title: "Social Media Strategy for B2B Companies: Beyond LinkedIn",
      excerpt: "Explore innovative social media approaches that B2B companies are using to build thought leadership and generate qualified leads.",
      image: "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=400",
      author: "Marcus Rivera",
      date: "December 8, 2024",
      readTime: "7 min read",
      category: "Social Media"
    },
    {
      title: "The Psychology of Premium Pricing: Why Expensive Feels Better",
      excerpt: "Understand the psychological principles behind premium pricing strategies and how to position your products for maximum perceived value.",
      image: "https://images.pexels.com/photos/3184340/pexels-photo-3184340.jpeg?auto=compress&cs=tinysrgb&w=400",
      author: "Alexandra Thompson",
      date: "December 5, 2024",
      readTime: "9 min read",
      category: "Pricing"
    },
    {
      title: "Content Marketing That Converts: From Awareness to Purchase",
      excerpt: "A comprehensive guide to creating content marketing campaigns that move prospects through your entire sales funnel effectively.",
      image: "https://images.pexels.com/photos/3184341/pexels-photo-3184341.jpeg?auto=compress&cs=tinysrgb&w=400",
      author: "Marcus Rivera",
      date: "December 2, 2024",
      readTime: "11 min read",
      category: "Content"
    },
    {
      title: "Marketing Automation: Scaling Personal Connections",
      excerpt: "How to implement marketing automation that maintains the personal touch while scaling your marketing efforts efficiently.",
      image: "https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=400",
      author: "Sophia Kim",
      date: "November 28, 2024",
      readTime: "6 min read",
      category: "Automation"
    }
  ];

  const categories = [
    { name: "Strategy", count: 12 },
    { name: "Branding", count: 8 },
    { name: "Analytics", count: 6 },
    { name: "Social Media", count: 10 },
    { name: "Content", count: 15 },
    { name: "Automation", count: 7 }
  ];

  const popularPosts = [
    { title: "5 Marketing Trends That Will Dominate 2024", views: "2.3K" },
    { title: "How to Calculate Marketing ROI Correctly", views: "1.8K" },
    { title: "The Ultimate Brand Positioning Guide", views: "1.5K" },
    { title: "Social Proof Strategies That Actually Work", views: "1.2K" }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-[#ff6a00] via-[#ee0979] to-[#ff6a00] text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Marketing Insights & Strategies
          </h1>
          <p className="text-xl md:text-2xl text-gray-100 max-w-3xl mx-auto">
            Expert insights, proven strategies, and actionable advice to help you build a stronger brand and accelerate business growth.
          </p>
          
          {/* Search Bar */}
          <div className="mt-8 max-w-md mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search articles..."
                className="w-full pl-10 pr-4 py-3 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="aspect-video lg:aspect-square">
                <img 
                  src={featuredPost.image} 
                  alt={featuredPost.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="mb-4">
                  <span className="bg-gradient-to-r from-[#ff6a00] to-[#ee0979] text-white px-4 py-2 rounded-full text-sm font-semibold">
                    Featured Article
                  </span>
                </div>
                <h2 className="text-2xl lg:text-3xl font-bold mb-4 leading-tight">
                  {featuredPost.title}
                </h2>
                <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                  {featuredPost.excerpt}
                </p>
                <div className="flex items-center text-sm text-gray-500 mb-6">
                  <User className="w-4 h-4 mr-2" />
                  <span className="mr-4">{featuredPost.author}</span>
                  <Calendar className="w-4 h-4 mr-2" />
                  <span className="mr-4">{featuredPost.date}</span>
                  <span>{featuredPost.readTime}</span>
                </div>
                <Link 
                  to="#" 
                  className="inline-flex items-center bg-gradient-to-r from-[#ff6a00] to-[#ee0979] text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 w-fit"
                >
                  Read Full Article
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Articles Grid */}
            <div className="lg:col-span-2">
              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-2">Latest Articles</h2>
                <p className="text-gray-600">Stay updated with our newest marketing insights and strategies.</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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
                      <div className="mb-3">
                        <span className="text-xs font-semibold text-[#ff6a00] bg-orange-50 px-2 py-1 rounded">
                          {post.category}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold mb-3 leading-tight group-hover:text-[#ff6a00] transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center text-xs text-gray-500 mb-4">
                        <User className="w-3 h-3 mr-1" />
                        <span className="mr-3">{post.author}</span>
                        <Calendar className="w-3 h-3 mr-1" />
                        <span className="mr-3">{post.date}</span>
                        <span>{post.readTime}</span>
                      </div>
                      <Link 
                        to="#" 
                        className="text-[#ff6a00] font-medium hover:text-[#ee0979] transition-colors inline-flex items-center text-sm"
                      >
                        Read More <ArrowRight className="ml-1 w-3 h-3" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              {/* Categories */}
              <div className="bg-white p-6 rounded-2xl shadow-lg mb-8">
                <h3 className="text-lg font-semibold mb-4">Categories</h3>
                <ul className="space-y-3">
                  {categories.map((category, index) => (
                    <li key={index} className="flex items-center justify-between hover:text-[#ff6a00] cursor-pointer transition-colors">
                      <span>{category.name}</span>
                      <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">{category.count}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Popular Posts */}
              <div className="bg-white p-6 rounded-2xl shadow-lg mb-8">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-[#ff6a00]" />
                  Popular Posts
                </h3>
                <ul className="space-y-4">
                  {popularPosts.map((post, index) => (
                    <li key={index} className="group">
                      <Link 
                        to="#" 
                        className="block hover:text-[#ff6a00] transition-colors"
                      >
                        <div className="text-sm font-medium mb-1 leading-tight group-hover:text-[#ff6a00]">
                          {post.title}
                        </div>
                        <div className="text-xs text-gray-500">
                          {post.views} views
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Newsletter Signup */}
              <div className="bg-gradient-to-br from-[#ff6a00] to-[#ee0979] p-6 rounded-2xl text-white">
                <h3 className="text-lg font-semibold mb-2">Stay Updated</h3>
                <p className="text-sm mb-4 text-gray-100">
                  Get the latest marketing insights delivered to your inbox weekly.
                </p>
                <form className="space-y-3">
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="w-full px-4 py-2 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white/50"
                  />
                  <button
                    type="submit"
                    className="w-full bg-white text-[#ff6a00] py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                  >
                    Subscribe
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Implement These Strategies?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Let our expert team help you turn these insights into actionable marketing campaigns that drive real business results.
          </p>
          <Link
            to="/contact"
            className="bg-gradient-to-r from-[#ff6a00] to-[#ee0979] text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 inline-flex items-center"
          >
            Schedule a Strategy Session
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Blog;