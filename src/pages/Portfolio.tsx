import React, { useState } from 'react';
import { ExternalLink, ArrowRight, Award, TrendingUp } from 'lucide-react';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', name: 'All Projects' },
    { id: 'branding', name: 'Brand Identity' },
    { id: 'digital', name: 'Digital Campaigns' },
    { id: 'ecommerce', name: 'E-commerce' },
    { id: 'b2b', name: 'B2B Marketing' }
  ];

  const projects = [
    {
      id: 1,
      title: "TechFlow Solutions",
      category: "b2b",
      description: "Complete brand transformation for B2B SaaS company, resulting in 300% increase in qualified leads.",
      image: "https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=600",
      tags: ["Brand Strategy", "Digital Marketing", "Lead Generation"],
      results: [
        { metric: "Lead Quality", improvement: "+300%" },
        { metric: "Brand Recognition", improvement: "+180%" },
        { metric: "Conversion Rate", improvement: "+120%" }
      ],
      industry: "Technology",
      duration: "6 months"
    },
    {
      id: 2,
      title: "LuxuryLife E-commerce",
      category: "ecommerce",
      description: "Premium e-commerce brand launch with sophisticated visual identity and targeted digital campaigns.",
      image: "https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=600",
      tags: ["Brand Identity", "E-commerce", "Social Media"],
      results: [
        { metric: "Sales Revenue", improvement: "+450%" },
        { metric: "Social Engagement", improvement: "+280%" },
        { metric: "Customer Retention", improvement: "+65%" }
      ],
      industry: "Retail",
      duration: "4 months"
    },
    {
      id: 3,
      title: "GreenEnergy Corp",
      category: "branding",
      description: "Sustainability-focused brand positioning for renewable energy company entering new markets.",
      image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600",
      tags: ["Brand Positioning", "Content Strategy", "PR"],
      results: [
        { metric: "Market Share", improvement: "+85%" },
        { metric: "Brand Trust", improvement: "+150%" },
        { metric: "Media Coverage", improvement: "+400%" }
      ],
      industry: "Energy",
      duration: "8 months"
    },
    {
      id: 4,
      title: "FinanceFirst Advisory",
      category: "digital",
      description: "Digital transformation campaign for financial services firm targeting high-net-worth individuals.",
      image: "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=600",
      tags: ["Digital Strategy", "Content Marketing", "SEO"],
      results: [
        { metric: "Organic Traffic", improvement: "+320%" },
        { metric: "Client Acquisition", improvement: "+190%" },
        { metric: "Online Visibility", improvement: "+250%" }
      ],
      industry: "Finance",
      duration: "12 months"
    },
    {
      id: 5,
      title: "HealthTech Innovations",
      category: "branding",
      description: "Complete rebrand for healthcare technology startup preparing for Series B funding.",
      image: "https://images.pexels.com/photos/3184340/pexels-photo-3184340.jpeg?auto=compress&cs=tinysrgb&w=600",
      tags: ["Brand Identity", "Investor Relations", "Product Marketing"],
      results: [
        { metric: "Funding Success", improvement: "+500%" },
        { metric: "Investor Interest", improvement: "+240%" },
        { metric: "Product Adoption", improvement: "+175%" }
      ],
      industry: "Healthcare",
      duration: "5 months"
    },
    {
      id: 6,
      title: "GlobalTrade Solutions",
      category: "b2b",
      description: "International expansion campaign for B2B logistics platform targeting European markets.",
      image: "https://images.pexels.com/photos/3184341/pexels-photo-3184341.jpeg?auto=compress&cs=tinysrgb&w=600",
      tags: ["Market Expansion", "B2B Marketing", "Lead Generation"],
      results: [
        { metric: "New Markets", improvement: "+8 countries" },
        { metric: "International Revenue", improvement: "+380%" },
        { metric: "Partnership Growth", improvement: "+220%" }
      ],
      industry: "Logistics",
      duration: "10 months"
    }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-[#ff6a00] via-[#ee0979] to-[#ff6a00] text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Our Portfolio
          </h1>
          <p className="text-xl md:text-2xl text-gray-100 max-w-3xl mx-auto">
            Discover how we've helped businesses across industries achieve extraordinary growth through strategic marketing and premium branding.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="group">
              <div className="text-4xl font-bold text-[#ff6a00] mb-2 group-hover:scale-110 transition-transform duration-300">500+</div>
              <div className="text-gray-600">Successful Projects</div>
            </div>
            <div className="group">
              <div className="text-4xl font-bold text-[#ff6a00] mb-2 group-hover:scale-110 transition-transform duration-300">25+</div>
              <div className="text-gray-600">Industries Served</div>
            </div>
            <div className="group">
              <div className="text-4xl font-bold text-[#ff6a00] mb-2 group-hover:scale-110 transition-transform duration-300">250%</div>
              <div className="text-gray-600">Average ROI Increase</div>
            </div>
            <div className="group">
              <div className="text-4xl font-bold text-[#ff6a00] mb-2 group-hover:scale-110 transition-transform duration-300">98%</div>
              <div className="text-gray-600">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeFilter === filter.id
                    ? 'bg-gradient-to-r from-[#ff6a00] to-[#ee0979] text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md hover:shadow-lg'
                }`}
              >
                {filter.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div key={project.id} className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden">
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-[#ff6a00] bg-orange-50 px-3 py-1 rounded-full">
                      {project.industry}
                    </span>
                    <span className="text-sm text-gray-500">{project.duration}</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-[#ff6a00] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, index) => (
                      <span key={index} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="border-t border-gray-200 pt-4 mb-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center">
                      <TrendingUp className="w-4 h-4 mr-1" />
                      Key Results
                    </h4>
                    <div className="grid grid-cols-1 gap-2">
                      {project.results.slice(0, 2).map((result, index) => (
                        <div key={index} className="flex justify-between items-center">
                          <span className="text-xs text-gray-600">{result.metric}</span>
                          <span className="text-xs font-semibold text-[#ff6a00]">{result.improvement}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <button className="w-full bg-gray-50 hover:bg-gray-100 text-gray-700 py-2 px-4 rounded-lg font-medium transition-all duration-300 flex items-center justify-center group-hover:bg-gradient-to-r group-hover:from-[#ff6a00] group-hover:to-[#ee0979] group-hover:text-white">
                    View Case Study
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Award-Winning Work
            </h2>
            <p className="text-xl text-gray-600">
              Our commitment to excellence has been recognized by industry leaders and publications.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="bg-gradient-to-r from-[#ff6a00] to-[#ee0979] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Best Brand Campaign</h3>
              <p className="text-gray-600">Marketing Excellence Awards 2023</p>
              <p className="text-sm text-[#ff6a00] font-medium mt-1">TechFlow Solutions Project</p>
            </div>
            <div className="text-center group">
              <div className="bg-gradient-to-r from-[#ff6a00] to-[#ee0979] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Digital Innovation Award</h3>
              <p className="text-gray-600">Digital Marketing Summit 2023</p>
              <p className="text-sm text-[#ff6a00] font-medium mt-1">FinanceFirst Advisory Campaign</p>
            </div>
            <div className="text-center group">
              <div className="bg-gradient-to-r from-[#ff6a00] to-[#ee0979] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Creative Excellence</h3>
              <p className="text-gray-600">Creative Industry Awards 2023</p>
              <p className="text-sm text-[#ff6a00] font-medium mt-1">LuxuryLife E-commerce Brand</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#ff6a00] to-[#ee0979] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Create Your Success Story?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Let's discuss how we can help your business achieve similar results and become our next portfolio success story.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-[#ff6a00] px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl inline-flex items-center justify-center">
              Start Your Project
              <ArrowRight className="ml-2 w-5 h-5" />
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-[#ff6a00] transition-all duration-300 inline-flex items-center justify-center">
              View All Case Studies
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;