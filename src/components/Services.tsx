import React, { useState } from 'react';
import { Code, Gamepad2, Cog, Zap, ChevronRight, Star, Clock, Shield } from 'lucide-react';

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const services = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Custom Scripts",
      description: "Professional Lua scripts tailored to your specific needs. From simple mechanics to complex game systems.",
      features: ["Advanced Scripting", "Performance Optimized", "Documentation Included"],
      color: "purple",
      stats: { projects: "500+", rating: "4.9", delivery: "48h" }
    },
    {
      icon: <Gamepad2 className="w-8 h-8" />,
      title: "Game Systems",
      description: "Complete game systems including combat, inventory, progression, and multiplayer frameworks.",
      features: ["Combat Systems", "Inventory Management", "Player Progression"],
      color: "blue",
      stats: { projects: "300+", rating: "4.8", delivery: "72h" }
    },
    {
      icon: <Cog className="w-8 h-8" />,
      title: "3D Models",
      description: "High-quality 3D models and assets designed specifically for Roblox environments.",
      features: ["Low-Poly Optimization", "Texture Mapping", "Animation Ready"],
      color: "emerald",
      stats: { projects: "800+", rating: "4.9", delivery: "24h" }
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Performance Tools",
      description: "Optimization tools and utilities to enhance your game's performance and user experience.",
      features: ["Memory Management", "FPS Optimization", "Loading Systems"],
      color: "orange",
      stats: { projects: "200+", rating: "5.0", delivery: "36h" }
    }
  ];

  const getColorClasses = (color, isHovered) => {
    const colors = {
      purple: {
        text: isHovered ? "text-purple-300" : "text-purple-400",
        border: "hover:border-purple-500/50",
        gradient: "from-purple-900/20 to-purple-600/10",
        button: "text-purple-400 hover:text-purple-300",
        stats: "text-purple-300"
      },
      blue: {
        text: isHovered ? "text-blue-300" : "text-blue-400",
        border: "hover:border-blue-500/50",
        gradient: "from-blue-900/20 to-blue-600/10",
        button: "text-blue-400 hover:text-blue-300",
        stats: "text-blue-300"
      },
      emerald: {
        text: isHovered ? "text-emerald-300" : "text-emerald-400",
        border: "hover:border-emerald-500/50",
        gradient: "from-emerald-900/20 to-emerald-600/10",
        button: "text-emerald-400 hover:text-emerald-300",
        stats: "text-emerald-300"
      },
      orange: {
        text: isHovered ? "text-orange-300" : "text-orange-400",
        border: "hover:border-orange-500/50",
        gradient: "from-orange-900/20 to-orange-600/10",
        button: "text-orange-400 hover:text-orange-300",
        stats: "text-orange-300"
      }
    };
    return colors[color];
  };

  return (
    <section id="services" className="py-20 bg-slate-800 relative overflow-hidden">
      {/* Floating background elements */}
      <div className="absolute top-10 right-10 w-32 h-32 bg-purple-500/10 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-10 left-10 w-24 h-24 bg-blue-500/10 rounded-full blur-xl animate-pulse delay-1000"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-full px-4 py-2 mb-6">
            <Star className="w-4 h-4 text-yellow-400" />
            <span className="text-sm text-slate-300">Trusted by 1000+ developers</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 bg-gradient-to-r from-white via-slate-200 to-slate-300 bg-clip-text text-transparent">
            Our Services
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Comprehensive Roblox development solutions to bring your vision to life
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const colorClasses = getColorClasses(service.color, hoveredIndex === index);
            
            return (
              <div
                key={index}
                className={`group bg-gradient-to-br from-slate-700/50 to-slate-800/50 backdrop-blur-sm p-8 rounded-2xl border border-slate-600/50 ${colorClasses.border} transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl cursor-pointer relative overflow-hidden`}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Hover gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${colorClasses.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`}></div>
                
                <div className="relative z-10">
                  <div className={`${colorClasses.text} mb-4 group-hover:scale-110 transition-all duration-300 inline-block p-3 rounded-xl bg-slate-800/50`}>
                    {service.icon}
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-slate-100 transition-colors duration-200">
                    {service.title}
                  </h3>
                  
                  <p className="text-slate-300 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  
                  {/* Stats row */}
                  <div className="flex justify-between items-center mb-6 p-3 bg-slate-800/30 rounded-lg">
                    <div className="text-center">
                      <div className="font-bold text-white text-sm">{service.stats.projects}</div>
                      <div className="text-xs text-slate-400">Projects</div>
                    </div>
                    <div className="text-center">
                      <div className={`font-bold text-sm flex items-center gap-1 ${colorClasses.stats}`}>
                        <Star className="w-3 h-3 fill-current" />
                        {service.stats.rating}
                      </div>
                      <div className="text-xs text-slate-400">Rating</div>
                    </div>
                    <div className="text-center">
                      <div className={`font-bold text-sm flex items-center gap-1 ${colorClasses.stats}`}>
                        <Clock className="w-3 h-3" />
                        {service.stats.delivery}
                      </div>
                      <div className="text-xs text-slate-400">Delivery</div>
                    </div>
                  </div>
                  
                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-slate-400 group-hover:text-slate-300 transition-colors duration-200">
                        <div className={`w-2 h-2 rounded-full mr-3 ${colorClasses.text.replace('text-', 'bg-')}`}></div>
                        <span className="flex items-center gap-2">
                          {feature}
                          {featureIndex === 0 && <Shield className="w-4 h-4 text-slate-500" />}
                        </span>
                      </li>
                    ))}
                  </ul>
                  
                  <button className={`${colorClasses.button} font-semibold transition-all duration-200 flex items-center gap-2 group-hover:gap-3 hover:scale-105`}>
                    Learn More
                    <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-4 bg-gradient-to-r from-purple-600 to-blue-600 p-6 rounded-2xl">
            <div className="text-white">
              <h3 className="font-bold text-lg mb-1">Need something custom?</h3>
              <p className="text-purple-100 text-sm">Let's discuss your unique requirements</p>
            </div>
            <button className="bg-white text-purple-600 px-6 py-3 rounded-xl font-semibold hover:bg-purple-50 transition-all duration-200 hover:scale-105 whitespace-nowrap">
              Get Quote
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}