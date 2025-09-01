import React from 'react';
import { Award, Target, Lightbulb } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              About Vredeburg Studio
            </h2>
            
            <p className="text-lg text-slate-300 mb-8 leading-relaxed">
              Founded by passionate Roblox developers, Vredeburg Studio specializes in creating 
              premium systems and models that push the boundaries of what's possible in Roblox. 
              Our team combines technical expertise with creative vision to deliver solutions 
              that exceed expectations.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="text-purple-400 mt-1">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Excellence in Development</h3>
                  <p className="text-slate-300">
                    Every project is crafted with meticulous attention to detail and industry best practices.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="text-blue-400 mt-1">
                  <Target className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Client-Focused Approach</h3>
                  <p className="text-slate-300">
                    We work closely with our clients to understand their vision and deliver exactly what they need.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="text-emerald-400 mt-1">
                  <Lightbulb className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Innovation & Creativity</h3>
                  <p className="text-slate-300">
                    We stay ahead of trends and continuously explore new possibilities in Roblox development.
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-gradient-to-br from-purple-500/20 to-blue-500/20 backdrop-blur-sm p-8 rounded-2xl border border-slate-600/50">
              <div className="grid grid-cols-2 gap-6 text-center">
                <div className="space-y-2">
                  <h3 className="text-3xl font-bold text-white">5+</h3>
                  <p className="text-slate-300">Years Experience</p>
                </div>
                <div className="space-y-2">
                  <h3 className="text-3xl font-bold text-white">100+</h3>
                  <p className="text-slate-300">Projects Completed</p>
                </div>
                <div className="space-y-2">
                  <h3 className="text-3xl font-bold text-white">99%</h3>
                  <p className="text-slate-300">Client Satisfaction</p>
                </div>
                <div className="space-y-2">
                  <h3 className="text-3xl font-bold text-white">24h</h3>
                  <p className="text-slate-300">Average Response</p>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-purple-500/20 rounded-full blur-xl"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-blue-500/20 rounded-full blur-xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}