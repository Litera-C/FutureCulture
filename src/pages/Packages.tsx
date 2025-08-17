import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Star, ArrowRight, Zap, Crown, Rocket } from 'lucide-react';

const Packages = () => {
  const packages = [
    {
      name: "Growth Starter",
      icon: <Rocket className="w-8 h-8" />,
      price: "$2,500",
      period: "/month",
      description: "Perfect for SMEs ready to establish their market presence with professional marketing.",
      features: [
        "Brand Strategy Consultation",
        "Social Media Management (3 platforms)",
        "Monthly Content Creation (20 pieces)",
        "Basic SEO Optimization",
        "Email Marketing Setup",
        "Monthly Performance Report",
        "Dedicated Account Manager"
      ],
      cta: "Start Growing",
      popular: false,
      color: "from-blue-500 to-blue-600"
    },
    {
      name: "Market Leader",
      icon: <Zap className="w-8 h-8" />,
      price: "$5,500",
      period: "/month",
      description: "Comprehensive marketing ecosystem for established businesses aiming for market dominance.",
      features: [
        "Everything in Growth Starter",
        "Advanced Digital Campaigns",
        "Content Creation (40 pieces/month)",
        "Advanced SEO & SEM",
        "Marketing Automation",
        "A/B Testing & Optimization",
        "Bi-weekly Strategy Sessions",
        "Priority Support"
      ],
      cta: "Dominate Your Market",
      popular: true,
      color: "from-[#ff6a00] to-[#ee0979]"
    },
    {
      name: "Enterprise Excellence",
      icon: <Crown className="w-8 h-8" />,
      price: "Custom",
      period: "pricing",
      description: "Premium, fully-customized marketing solutions for enterprises and high-growth companies.",
      features: [
        "Everything in Market Leader",
        "Custom Marketing Technology Stack",
        "Dedicated Team (5+ specialists)",
        "24/7 Support & Monitoring",
        "Advanced Analytics & BI",
        "International Campaign Management",
        "Executive-Level Reporting",
        "Quarterly Strategy Reviews"
      ],
      cta: "Get Custom Quote",
      popular: false,
      color: "from-purple-600 to-pink-600"
    }
  ];

  const addOns = [
    { name: "Brand Identity Design", price: "$3,500", description: "Complete visual identity package" },
    { name: "Website Development", price: "$8,500", description: "Premium business website" },
    { name: "Video Production", price: "$2,500", description: "Professional marketing videos" },
    { name: "Photography Package", price: "$1,500", description: "Professional product/corporate photos" },
    { name: "PR & Media Outreach", price: "$2,000/month", description: "Strategic public relations campaigns" },
    { name: "Trade Show Marketing", price: "$5,000", description: "Complete trade show presence" }
  ];

  const comparison = [
    { feature: "Strategy Development", starter: true, leader: true, enterprise: true },
    { feature: "Social Media Management", starter: "3 platforms", leader: "5 platforms", enterprise: "Unlimited" },
    { feature: "Content Creation", starter: "20/month", leader: "40/month", enterprise: "Unlimited" },
    { feature: "SEO Optimization", starter: "Basic", leader: "Advanced", enterprise: "Enterprise" },
    { feature: "Paid Advertising", starter: false, leader: true, enterprise: true },
    { feature: "Marketing Automation", starter: false, leader: true, enterprise: "Advanced" },
    { feature: "Analytics & Reporting", starter: "Monthly", leader: "Bi-weekly", enterprise: "Real-time" },
    { feature: "Team Size", starter: "2-3", leader: "4-5", enterprise: "5+" },
    { feature: "Support Level", starter: "Business Hours", leader: "Priority", enterprise: "24/7" },
    { feature: "Custom Integrations", starter: false, leader: false, enterprise: true }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-[#ff6a00] via-[#ee0979] to-[#ff6a00] text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Marketing Packages & Pricing
          </h1>
          <p className="text-xl md:text-2xl text-gray-100 max-w-3xl mx-auto">
            Transparent, scalable marketing solutions designed to grow with your business. No hidden fees, no long-term contracts.
          </p>
        </div>
      </section>

      {/* Packages Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Choose Your Growth Plan
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Each package is designed to deliver maximum ROI while providing the flexibility to scale as your business grows.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <div key={index} className={`relative bg-white rounded-2xl shadow-xl overflow-hidden transform hover:-translate-y-2 transition-all duration-300 ${pkg.popular ? 'ring-4 ring-[#ff6a00] scale-105' : ''}`}>
                {pkg.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-[#ff6a00] to-[#ee0979] text-white text-center py-2 text-sm font-semibold">
                    ⭐ MOST POPULAR
                  </div>
                )}
                
                <div className="p-8">
                  <div className={`w-16 h-16 bg-gradient-to-r ${pkg.color} rounded-2xl flex items-center justify-center text-white mb-6`}>
                    {pkg.icon}
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                  <p className="text-gray-600 mb-6">{pkg.description}</p>
                  
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-[#203a43]">{pkg.price}</span>
                    <span className="text-gray-600">{pkg.period}</span>
                  </div>
                  
                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-[#ff6a00] mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Link
                    to="/contact"
                    className={`block w-full py-4 px-6 rounded-xl font-semibold text-center transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg ${
                      pkg.popular 
                        ? 'bg-gradient-to-r from-[#ff6a00] to-[#ee0979] text-white'
                        : 'bg-gray-900 text-white hover:bg-gray-800'
                    }`}
                  >
                    {pkg.cta}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Detailed Package Comparison
            </h2>
            <p className="text-xl text-gray-600">
              Compare features across all packages to find the perfect fit for your business needs.
            </p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-2xl shadow-lg overflow-hidden">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold text-gray-900">Features</th>
                  <th className="px-6 py-4 text-center font-semibold text-gray-900">Growth Starter</th>
                  <th className="px-6 py-4 text-center font-semibold text-white bg-gradient-to-r from-[#ff6a00] to-[#ee0979]">Market Leader</th>
                  <th className="px-6 py-4 text-center font-semibold text-gray-900">Enterprise Excellence</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {comparison.map((item, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900">{item.feature}</td>
                    <td className="px-6 py-4 text-center">
                      {typeof item.starter === 'boolean' ? (
                        item.starter ? <CheckCircle className="w-5 h-5 text-green-500 mx-auto" /> : <span className="text-gray-400">—</span>
                      ) : (
                        <span className="text-gray-700">{item.starter}</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center bg-orange-50">
                      {typeof item.leader === 'boolean' ? (
                        item.leader ? <CheckCircle className="w-5 h-5 text-green-500 mx-auto" /> : <span className="text-gray-400">—</span>
                      ) : (
                        <span className="text-gray-700 font-medium">{item.leader}</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {typeof item.enterprise === 'boolean' ? (
                        item.enterprise ? <CheckCircle className="w-5 h-5 text-green-500 mx-auto" /> : <span className="text-gray-400">—</span>
                      ) : (
                        <span className="text-gray-700">{item.enterprise}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Add-ons Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Additional Services
            </h2>
            <p className="text-xl text-gray-600">
              Enhance any package with these specialized add-on services tailored to your specific needs.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {addOns.map((addon, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
                <h3 className="text-lg font-semibold mb-2">{addon.name}</h3>
                <p className="text-gray-600 mb-3">{addon.description}</p>
                <div className="text-[#ff6a00] font-semibold text-lg">{addon.price}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Frequently Asked Questions
            </h2>
          </div>
          
          <div className="space-y-6">
            <div className="border border-gray-200 rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-2">Are there any setup fees or long-term contracts?</h3>
              <p className="text-gray-600">No setup fees and no long-term contracts required. You can start with month-to-month arrangements and scale as needed.</p>
            </div>
            <div className="border border-gray-200 rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-2">Can I customize a package to fit my specific needs?</h3>
              <p className="text-gray-600">Absolutely! We regularly customize packages to match unique business requirements. Contact us to discuss your specific needs.</p>
            </div>
            <div className="border border-gray-200 rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-2">How quickly can we get started?</h3>
              <p className="text-gray-600">We can begin onboarding within 48 hours of contract signing, with initial strategy sessions scheduled within the first week.</p>
            </div>
            <div className="border border-gray-200 rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-2">What kind of results can I expect?</h3>
              <p className="text-gray-600">While results vary by industry and starting point, our clients typically see 25-250% improvement in key metrics within the first 6 months.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#ff6a00] to-[#ee0979] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Invest in Your Growth?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Schedule a free strategy session to discuss which package is the perfect fit for your business goals and budget.
          </p>
          <Link
            to="/contact"
            className="bg-white text-[#ff6a00] px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl inline-flex items-center"
          >
            Schedule Free Consultation
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Packages;