import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, Calendar, CheckCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    budget: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    setIsSubmitted(true);
  };

  const services = [
    "Brand Strategy & Positioning",
    "Digital Marketing Campaigns", 
    "Creative Design & Content",
    "SEO & Search Marketing",
    "Social Media Management",
    "Analytics & Optimization",
    "Complete Marketing Package",
    "Not Sure - Need Consultation"
  ];

  const budgetRanges = [
    "Under $5,000",
    "$5,000 - $15,000",
    "$15,000 - $35,000", 
    "$35,000 - $75,000",
    "$75,000+",
    "Let's discuss"
  ];

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email Us",
      detail: "hello@futureculture.com",
      description: "Send us an email and we'll respond within 24 hours"
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Call Us",
      detail: "+1 (555) 123-4567",
      description: "Speak directly with our strategy team"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Visit Us",
      detail: "123 Business Ave, New York, NY 10001",
      description: "Schedule an in-person consultation"
    }
  ];

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-[#F8F9F5] flex items-center justify-center py-20">
        <div className="max-w-md mx-auto text-center bg-white p-8 rounded-2xl shadow-xl">
          <div className="w-16 h-16 bg-gradient-to-r from-[#ff6a00] to-[#ee0979] rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold mb-4">Thank You!</h2>
          <p className="text-gray-600 mb-6">
            We've received your inquiry and will get back to you within 24 hours with a personalized strategy discussion.
          </p>
          <button
            onClick={() => setIsSubmitted(false)}
            className="bg-gradient-to-r from-[#ff6a00] to-[#ee0979] text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300"
          >
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-[#ff6a00] via-[#ee0979] to-[#ff6a00] text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Let's Transform Your Business
          </h1>
          <p className="text-xl md:text-2xl text-gray-100 max-w-3xl mx-auto">
            Ready to accelerate your growth? Schedule a free strategy consultation and discover how we can help your business thrive.
          </p>
        </div>
      </section>

      {/* Contact Form & Info Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="bg-white p-8 rounded-2xl shadow-xl">
              <h2 className="text-2xl font-bold mb-6">Get Your Free Strategy Session</h2>
              <p className="text-gray-600 mb-8">
                Tell us about your business goals and challenges. We'll provide a customized strategy roadmap in our consultation call.
              </p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ff6a00] focus:border-transparent transition-all duration-300"
                      placeholder="John Smith"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ff6a00] focus:border-transparent transition-all duration-300"
                      placeholder="john@company.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                      Company Name *
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      required
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ff6a00] focus:border-transparent transition-all duration-300"
                      placeholder="Your Company"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ff6a00] focus:border-transparent transition-all duration-300"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                      Service Interest
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ff6a00] focus:border-transparent transition-all duration-300"
                    >
                      <option value="">Select a service</option>
                      {services.map((service, index) => (
                        <option key={index} value={service}>{service}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-2">
                      Budget Range
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ff6a00] focus:border-transparent transition-all duration-300"
                    >
                      <option value="">Select budget range</option>
                      {budgetRanges.map((range, index) => (
                        <option key={index} value={range}>{range}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Tell us about your project *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ff6a00] focus:border-transparent transition-all duration-300 resize-none"
                    placeholder="Describe your business goals, challenges, and how we can help you achieve success..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#ff6a00] to-[#ee0979] text-white py-4 px-6 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center"
                >
                  Send Message & Book Consultation
                  <Send className="ml-2 w-5 h-5" />
                </button>
              </form>
            </div>

            {/* Contact Info & Other Options */}
            <div className="space-y-8">
              {/* Contact Information */}
              <div className="bg-white p-8 rounded-2xl shadow-xl">
                <h3 className="text-xl font-bold mb-6">Other Ways to Reach Us</h3>
                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="bg-gradient-to-r from-[#ff6a00] to-[#ee0979] p-3 rounded-lg text-white flex-shrink-0">
                        {info.icon}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">{info.title}</h4>
                        <p className="text-[#ff6a00] font-medium">{info.detail}</p>
                        <p className="text-sm text-gray-600">{info.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* WhatsApp Integration */}
              <div className="bg-gradient-to-r from-[#ff6a00] to-[#ee0979] p-8 rounded-2xl text-white">
                <div className="flex items-center mb-4">
                  <MessageSquare className="w-8 h-8 mr-3" />
                  <h3 className="text-xl font-bold">Quick WhatsApp Chat</h3>
                </div>
                <p className="mb-6 text-gray-100">
                  Need immediate assistance? Chat with our team directly on WhatsApp for instant responses to your marketing questions.
                </p>
                <button className="bg-white text-[#ff6a00] px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center">
                  <MessageSquare className="w-5 h-5 mr-2" />
                  Start WhatsApp Chat
                </button>
              </div>

              {/* Schedule Meeting */}
              <div className="bg-white p-8 rounded-2xl shadow-xl">
                <div className="flex items-center mb-4">
                  <Calendar className="w-8 h-8 mr-3 text-[#ff6a00]" />
                  <h3 className="text-xl font-bold">Schedule a Call</h3>
                </div>
                <p className="text-gray-600 mb-6">
                  Prefer to speak directly? Book a 30-minute strategy call with our marketing experts to discuss your needs in detail.
                </p>
                <button className="w-full bg-[#203a43] text-white py-3 px-6 rounded-lg font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center">
                  <Calendar className="w-5 h-5 mr-2" />
                  Book Strategy Call
                </button>
              </div>

              {/* Response Time */}
              <div className="bg-gray-50 p-6 rounded-xl">
                <h4 className="font-semibold text-gray-900 mb-2">Our Response Promise</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Email inquiries: Within 24 hours</li>
                  <li>• Phone calls: Same business day</li>
                  <li>• WhatsApp messages: Within 2 hours</li>
                  <li>• Strategy consultations: Within 48 hours</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-600">Quick answers to common questions about working with Future Culture.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">How quickly can we get started?</h4>
                <p className="text-gray-600 text-sm">We can begin initial strategy work within 48 hours of our consultation call.</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Do you work with small businesses?</h4>
                <p className="text-gray-600 text-sm">Yes! We serve businesses of all sizes, from startups to enterprise companies.</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">What's included in the free consultation?</h4>
                <p className="text-gray-600 text-sm">A 30-minute strategy session with actionable recommendations and a custom proposal.</p>
              </div>
            </div>
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Are there any long-term contracts?</h4>
                <p className="text-gray-600 text-sm">No long-term contracts required. We work month-to-month with our clients.</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Can you help with international markets?</h4>
                <p className="text-gray-600 text-sm">Absolutely! We have experience with global campaigns and market expansion.</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">What industries do you specialize in?</h4>
                <p className="text-gray-600 text-sm">We work across 25+ industries with particular expertise in B2B, tech, and professional services.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;