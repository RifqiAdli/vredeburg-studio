import React from 'react';
import { Github, Twitter, Mail, ExternalLink } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 border-t border-slate-700 relative overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-transparent to-blue-900/20 animate-pulse"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-emerald-400 bg-clip-text text-transparent mb-4 animate-pulse">
              Vredeburg Studio
            </h3>
            <p className="text-slate-300 mb-6 max-w-md leading-relaxed">
              Premium Roblox development services delivering exceptional systems, 
              models, and scripts for creators worldwide. Building the future of gaming, one line of code at a time.
            </p>
            <div className="flex space-x-4">
              <button className="text-slate-400 hover:text-purple-400 transition-all duration-300 hover:scale-110 hover:rotate-12 p-2 rounded-lg hover:bg-purple-400/10">
                <Github className="w-6 h-6" />
              </button>
              <button className="text-slate-400 hover:text-blue-400 transition-all duration-300 hover:scale-110 hover:rotate-12 p-2 rounded-lg hover:bg-blue-400/10">
                <Twitter className="w-6 h-6" />
              </button>
              <button className="text-slate-400 hover:text-emerald-400 transition-all duration-300 hover:scale-110 hover:rotate-12 p-2 rounded-lg hover:bg-emerald-400/10">
                <Mail className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Services */}
          <div className="group">
            <h4 className="text-lg font-semibold text-white mb-4 group-hover:text-purple-400 transition-colors duration-300">
              Services
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-slate-400 hover:text-white transition-all duration-200 hover:translate-x-2 flex items-center gap-2 group">
                  Custom Scripts
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-white transition-all duration-200 hover:translate-x-2 flex items-center gap-2 group">
                  Game Systems
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-white transition-all duration-200 hover:translate-x-2 flex items-center gap-2 group">
                  3D Models
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-white transition-all duration-200 hover:translate-x-2 flex items-center gap-2 group">
                  Performance Tools
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="group">
            <h4 className="text-lg font-semibold text-white mb-4 group-hover:text-blue-400 transition-colors duration-300">
              Company
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#about" className="text-slate-400 hover:text-white transition-all duration-200 hover:translate-x-2 flex items-center gap-2 group">
                  About Us
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-white transition-all duration-200 hover:translate-x-2 flex items-center gap-2 group">
                  Portfolio
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a href="#contact" className="text-slate-400 hover:text-white transition-all duration-200 hover:translate-x-2 flex items-center gap-2 group">
                  Contact
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-white transition-all duration-200 hover:translate-x-2 flex items-center gap-2 group">
                  Support
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Enhanced bottom section */}
        <div className="border-t border-slate-700 mt-12 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <p className="text-slate-400">
                © {currentYear} Vredeburg Studio. All rights reserved.
              </p>
              <div className="flex items-center gap-2 text-slate-500 text-sm">
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
                <span>Built with ❤️ for Roblox creators</span>
              </div>
            </div>
            <div className="flex space-x-6">
              <a href="#" className="text-slate-400 hover:text-white transition-colors duration-200 text-sm hover:underline">
                Privacy Policy
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors duration-200 text-sm hover:underline">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}