import React from 'react';
import { Shield, Clock, Users, Star, Headphones, Rocket } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Secure & Reliable",
      description: "All our systems are thoroughly tested and built with security best practices."
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Fast Delivery",
      description: "Quick turnaround times without compromising on quality and attention to detail."
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Expert Team",
      description: "Experienced developers with deep knowledge of Roblox's ecosystem and limitations."
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: "Premium Quality",
      description: "Industry-leading standards with clean code and comprehensive documentation."
    },
    {
      icon: <Headphones className="w-6 h-6" />,
      title: "24/7 Support",
      description: "Dedicated support team available around the clock for any questions or issues."
    },
    {
      icon: <Rocket className="w-6 h-6" />,
      title: "Performance Focused",
      description: "Optimized for maximum performance to ensure smooth gameplay experiences."
    }
  ];

  return (
    <section id="features" className="py-20 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Why Choose Vredeburg Studio?
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            We deliver exceptional Roblox development solutions with unmatched quality and support
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700/50 hover:border-emerald-400/50 transition-all duration-300 hover:transform hover:-translate-y-2"
            >
              <div className="text-emerald-400 mb-4 group-hover:text-emerald-300 transition-colors duration-200">
                {feature.icon}
              </div>
              
              <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-emerald-100 transition-colors duration-200">
                {feature.title}
              </h3>
              
              <p className="text-slate-300 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}