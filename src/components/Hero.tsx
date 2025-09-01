import React, { useState, useEffect } from 'react';
import { ChevronRight, Play, X, Volume2, VolumeX, Maximize2 } from 'lucide-react';

export default function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalClosing, setIsModalClosing] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const scrollToServices = () => {
    const element = document.querySelector('#services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openModal = () => {
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden'; // Prevent background scroll
  };

  const closeModal = () => {
    setIsModalClosing(true);
    // Start closing animation
    setTimeout(() => {
      setIsModalOpen(false);
      setIsModalClosing(false);
      document.body.style.overflow = 'unset';
    }, 400); // Match animation duration
  };

  // Close modal on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        closeModal();
      }
    };

    if (isModalOpen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isModalOpen]);

  return (
    <>
      <section id="home" className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%239CA3AF%22%20fill-opacity%3D%220.05%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50"></div>
       
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Premium Roblox
              <span className="block bg-gradient-to-r from-purple-400 via-blue-400 to-emerald-400 bg-clip-text text-transparent">
                Systems & Models
              </span>
            </h1>
           
            <p className="text-xl sm:text-2xl text-slate-300 mb-8 leading-relaxed">
              Elevate your Roblox experience with cutting-edge systems,
              custom models, and professional-grade scripts crafted by experts.
            </p>
           
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <button
                onClick={scrollToServices}
                className="group bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center gap-2"
              >
                Explore Our Work
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform duration-200" />
              </button>
             
              <button 
                onClick={openModal}
                className="group bg-slate-800 hover:bg-slate-700 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 border border-slate-600 hover:border-slate-500 flex items-center gap-2 hover:scale-105 hover:shadow-lg relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 via-blue-500/20 to-purple-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                <div className="relative flex items-center gap-2">
                  <div className="relative">
                    <Play size={18} className="group-hover:scale-110 transition-transform duration-200" />
                    <div className="absolute inset-0 bg-white/20 rounded-full scale-0 group-hover:scale-150 transition-transform duration-300"></div>
                  </div>
                  Watch Demo
                </div>
              </button>
            </div>
           
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
              <div className="space-y-2">
                <h3 className="text-3xl font-bold text-white">500+</h3>
                <p className="text-slate-400">Models Created</p>
              </div>
              <div className="space-y-2">
                <h3 className="text-3xl font-bold text-white">50+</h3>
                <p className="text-slate-400">Happy Clients</p>
              </div>
              <div className="space-y-2">
                <h3 className="text-3xl font-bold text-white">24/7</h3>
                <p className="text-slate-400">Support</p>
              </div>
            </div>
          </div>
        </div>
       
        {/* Floating elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-purple-500/10 rounded-full blur-xl animate-pulse" style={{ animation: 'float 6s ease-in-out infinite' }}></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-blue-500/10 rounded-full blur-xl animate-pulse delay-1000" style={{ animation: 'float 8s ease-in-out infinite reverse' }}></div>
      </section>

      {/* Video Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className={`absolute inset-0 bg-black/80 backdrop-blur-sm transition-all duration-500 ease-out ${
              isModalClosing ? 'opacity-0 backdrop-blur-none' : 'opacity-100'
            }`}
            onClick={closeModal}
          ></div>
          
          {/* Modal Content */}
          <div 
            className={`relative bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-slate-700 w-full max-w-4xl transform transition-all duration-700 ease-out ${
              isModalClosing ? 'animate-modalExit' : 'animate-modalEntrance'
            }`}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 border-b border-slate-700">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-slate-300 text-sm ml-4">Vredeburg Studio - Demo Reel</span>
              </div>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="p-2 text-slate-400 hover:text-white transition-colors duration-200 rounded-lg hover:bg-slate-800"
                >
                  {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                </button>
                <button className="p-2 text-slate-400 hover:text-white transition-colors duration-200 rounded-lg hover:bg-slate-800">
                  <Maximize2 size={18} />
                </button>
                <button
                  onClick={closeModal}
                  className="p-2 text-slate-400 hover:text-white transition-colors duration-200 rounded-lg hover:bg-slate-800"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Video Container */}
            <div className="relative aspect-video bg-black">
              {/* Demo Video - Replace with actual video URL */}
              <iframe
                src="https://www.youtube.com/embed/jI4fW8AR1hE?si=qW75VO9qByPHFc-o&amp;controls=0&autoplay=1&modestbranding=1&rel=0"
                className="w-full h-full"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                title="Vredeburg Studio Demo"
              ></iframe>
            </div>

            {/* Modal Footer */}
            <div className="p-6 bg-gradient-to-r from-slate-800 to-slate-900">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                  <h3 className="text-lg font-semibold text-white mb-1">
                    See Our Work in Action
                  </h3>
                  <p className="text-slate-400 text-sm">
                    Watch how we transform ideas into exceptional Roblox experiences
                  </p>
                </div>
                
                <div className="flex gap-3">
                  <button 
                    onClick={closeModal}
                    className="px-4 py-2 text-slate-400 hover:text-white transition-colors duration-200 rounded-lg hover:bg-slate-700"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      closeModal();
                      scrollToServices();
                    }}
                    className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white px-6 py-2 rounded-lg font-semibold transition-all duration-200 hover:scale-105 flex items-center gap-2"
                  >
                    Get Started
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Custom CSS for advanced animations */}
      <style>{`
        @keyframes fadeInBackdrop {
          from {
            opacity: 0;
            backdrop-filter: blur(0px);
          }
          to {
            opacity: 1;
            backdrop-filter: blur(8px);
          }
        }

        @keyframes modalEntrance {
          0% {
            opacity: 0;
            transform: scale(0.3) rotateX(-15deg) rotateY(15deg) translateY(50px);
            filter: blur(10px);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.05) rotateX(-5deg) rotateY(5deg) translateY(-10px);
            filter: blur(2px);
          }
          100% {
            opacity: 1;
            transform: scale(1) rotateX(0deg) rotateY(0deg) translateY(0px);
            filter: blur(0px);
          }
        }

        @keyframes modalExit {
          0% {
            opacity: 1;
            transform: scale(1) rotateX(0deg) rotateY(0deg) translateY(0px);
            filter: blur(0px);
          }
          50% {
            opacity: 0.6;
            transform: scale(0.95) rotateX(5deg) rotateY(-5deg) translateY(10px);
            filter: blur(1px);
          }
          100% {
            opacity: 0;
            transform: scale(0.2) rotateX(15deg) rotateY(-20deg) translateY(100px);
            filter: blur(15px);
          }
        }

        .animate-modalEntrance {
          animation: modalEntrance 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }

        .animate-modalExit {
          animation: modalExit 0.4s cubic-bezier(0.55, 0.085, 0.68, 0.53) forwards;
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-10px) rotate(5deg);
          }
        }
      `}</style>
    </>
  );
}