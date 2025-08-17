import React from 'react';
import { Users, Award, Target, Lightbulb, Heart, Globe } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Results-Driven",
      description: "Every strategy we implement is designed to deliver measurable business outcomes and sustainable growth."
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Innovation First",
      description: "We stay ahead of industry trends to ensure our clients benefit from cutting-edge marketing approaches."
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Client Partnership",
      description: "We believe in building long-term relationships based on trust, transparency, and mutual success."
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Global Perspective",
      description: "Our diverse team brings international insights to help brands succeed in global markets."
    }
  ];

  const team = [
    {
      name: "Alexandra Thompson",
      role: "Founder & Creative Director",
      image: "https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "15+ years in brand strategy and creative leadership, former VP at global agencies."
    },
    {
      name: "Marcus Rivera",
      role: "Head of Digital Strategy",
      image: "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Digital marketing expert with proven track record in scaling B2B and B2C campaigns."
    },
    {
      name: "Sophia Kim",
      role: "Brand Innovation Lead",
      image: "https://images.pexels.com/photos/3184340/pexels-photo-3184340.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Award-winning designer specializing in premium brand identity and visual storytelling."
    },
    {
      name: "David Chen",
      role: "Growth Analytics Director",
      image: "https://images.pexels.com/photos/3184341/pexels-photo-3184341.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Data scientist turned marketer, focused on ROI optimization and predictive analytics."
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-[#ff6a00] via-[#ee0979] to-[#ff6a00] text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            About Future Culture
          </h1>
          <p className="text-xl md:text-2xl text-gray-100 max-w-3xl mx-auto">
            We're a premium marketing agency dedicated to helping ambitious businesses achieve extraordinary growth through strategic branding and innovative marketing solutions.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                At Future Culture, we believe that exceptional marketing isn't just about promoting products—it's about creating meaningful connections between brands and their audiences. Our mission is to empower businesses to achieve sustainable growth through strategic, data-driven marketing that resonates with their target markets.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Since our founding, we've helped over 500 companies transform their market presence, increase their revenue, and build lasting brand loyalty. We work exclusively with businesses that share our commitment to excellence and innovation.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#ff6a00] mb-2">2018</div>
                  <div className="text-gray-600">Founded</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#ff6a00] mb-2">500+</div>
                  <div className="text-gray-600">Projects Delivered</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Team collaboration"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#ff6a00]/20 to-transparent rounded-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              These principles guide every decision we make and every strategy we develop for our clients.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="group text-center p-6 rounded-2xl hover:bg-gray-50 transition-all duration-300">
                <div className="text-[#ff6a00] mb-4 flex justify-center group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Meet Our Leadership Team
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Industry veterans with a passion for driving business growth through innovative marketing strategies.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="group text-center">
                <div className="relative mb-6">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-64 object-cover rounded-2xl shadow-lg group-hover:shadow-2xl transition-all duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#ff6a00]/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                <div className="text-[#ff6a00] font-medium mb-3">{member.role}</div>
                <p className="text-gray-600 text-sm leading-relaxed">{member.description}</p>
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
              Recognition & Awards
            </h2>
            <p className="text-xl text-gray-600">
              Our commitment to excellence has been recognized by industry leaders.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="bg-gradient-to-r from-[#ff6a00] to-[#ee0979] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Marketing Agency of the Year</h3>
              <p className="text-gray-600">Marketing Excellence Awards 2023</p>
            </div>
            <div className="text-center group">
              <div className="bg-gradient-to-r from-[#ff6a00] to-[#ee0979] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Best Client Service</h3>
              <p className="text-gray-600">Business Excellence Awards 2023</p>
            </div>
            <div className="text-center group">
              <div className="bg-gradient-to-r from-[#ff6a00] to-[#ee0979] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Innovation in Digital Marketing</h3>
              <p className="text-gray-600">Tech Marketing Summit 2023</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;