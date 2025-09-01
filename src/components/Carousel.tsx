import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

interface CarouselItem {
  id: number;
  title: string;
  description: string;
  image: string;
  rating: number;
  price: string;
  category: string;
}

export default function Carousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [currentX, setCurrentX] = useState(0);
  const [translateX, setTranslateX] = useState(0);
  const [dragVelocity, setDragVelocity] = useState(0);

  const portfolioItems: CarouselItem[] = [
    {
      id: 1,
      title: "Advanced Combat System",
      description: "Complete PvP combat system with combos, special abilities, and damage calculations.",
      image: "https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=800",
      rating: 5,
      price: "$299",
      category: "Game System"
    },
    {
      id: 2,
      title: "Inventory Management",
      description: "Sophisticated inventory system with drag-and-drop, item stacking, and trading features.",
      image: "https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=800",
      rating: 5,
      price: "$199",
      category: "UI System"
    },
    {
      id: 3,
      title: "Medieval Castle Pack",
      description: "High-quality medieval castle models with detailed textures and modular components.",
      image: "https://images.pexels.com/photos/208736/pexels-photo-208736.jpeg?auto=compress&cs=tinysrgb&w=800",
      rating: 4,
      price: "$149",
      category: "3D Models"
    },
    {
      id: 4,
      title: "Racing System",
      description: "Complete racing game framework with lap timing, checkpoints, and leaderboards.",
      image: "https://images.pexels.com/photos/358070/pexels-photo-358070.jpeg?auto=compress&cs=tinysrgb&w=800",
      rating: 5,
      price: "$399",
      category: "Game System"
    },
    {
      id: 5,
      title: "Weapon Arsenal",
      description: "Collection of animated weapons with realistic physics and sound effects.",
      image: "https://images.pexels.com/photos/163064/play-stone-network-networked-interactive-163064.jpeg?auto=compress&cs=tinysrgb&w=800",
      rating: 4,
      price: "$89",
      category: "3D Models"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % portfolioItems.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + portfolioItems.length) % portfolioItems.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  // Mouse/Touch drag handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    setIsAutoPlaying(false);
    setStartX(e.clientX);
    setCurrentX(e.clientX);
    setDragVelocity(0);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    
    const diff = e.clientX - startX;
    const velocity = e.clientX - currentX;
    setCurrentX(e.clientX);
    setTranslateX(diff * 0.8); // Add resistance for smoother feel
    setDragVelocity(velocity);
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    
    const diff = currentX - startX;
    const threshold = 80; // Reduced threshold
    const velocityThreshold = 5; // Add velocity-based detection
    
    if (Math.abs(diff) > threshold || Math.abs(dragVelocity) > velocityThreshold) {
      if (diff > 0 || dragVelocity > velocityThreshold) {
        prevSlide();
      } else if (diff < 0 || dragVelocity < -velocityThreshold) {
        nextSlide();
      }
    }
    
    setIsDragging(false);
    setTranslateX(0);
    setDragVelocity(0);
    setTimeout(() => setIsAutoPlaying(true), 2000); // Reduced delay
  };

  // Touch handlers for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    setIsAutoPlaying(false);
    setStartX(e.touches[0].clientX);
    setCurrentX(e.touches[0].clientX);
    setDragVelocity(0);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    
    const diff = e.touches[0].clientX - startX;
    const velocity = e.touches[0].clientX - currentX;
    setCurrentX(e.touches[0].clientX);
    setTranslateX(diff * 0.8);
    setDragVelocity(velocity);
  };

  const handleTouchEnd = () => {
    if (!isDragging) return;
    
    const diff = currentX - startX;
    const threshold = 40; // Smaller threshold for touch
    const velocityThreshold = 3;
    
    if (Math.abs(diff) > threshold || Math.abs(dragVelocity) > velocityThreshold) {
      if (diff > 0 || dragVelocity > velocityThreshold) {
        prevSlide();
      } else if (diff < 0 || dragVelocity < -velocityThreshold) {
        nextSlide();
      }
    }
    
    setIsDragging(false);
    setTranslateX(0);
    setDragVelocity(0);
    setTimeout(() => setIsAutoPlaying(true), 2000);
  };

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, currentSlide]);

  const handleMouseEnter = () => {
    if (!isDragging) setIsAutoPlaying(false);
  };
  const handleMouseLeave = () => {
    if (!isDragging) setIsAutoPlaying(true);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Featured Portfolio
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Explore our latest creations and see the quality that sets us apart
          </p>
        </div>

        <div 
          className="relative max-w-4xl mx-auto"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {/* Main carousel container */}
          <div className="relative overflow-hidden rounded-2xl bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 group">
            {/* Drag hint indicator */}
            <div className={`absolute top-4 right-4 z-20 transition-all duration-300 ${isDragging ? 'opacity-0' : 'opacity-60 group-hover:opacity-100'}`}>
              <div className="flex items-center gap-2 bg-slate-900/80 backdrop-blur-sm px-3 py-2 rounded-full text-slate-300 text-sm">
                <div className="flex gap-1">
                  <div className="w-1 h-1 bg-slate-400 rounded-full animate-pulse"></div>
                  <div className="w-1 h-1 bg-slate-400 rounded-full animate-pulse delay-100"></div>
                  <div className="w-1 h-1 bg-slate-400 rounded-full animate-pulse delay-200"></div>
                </div>
                <span>Drag to explore</span>
              </div>
            </div>

            <div 
              className={`flex ease-out ${
                isDragging 
                  ? 'cursor-grabbing transition-none' 
                  : 'cursor-grab transition-all duration-700'
              } ${isDragging ? 'select-none' : ''}`}
              style={{ 
                transform: `translateX(-${currentSlide * 100}%) translateX(${translateX}px)`,
                transition: isDragging ? 'none' : 'transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
              }}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              {portfolioItems.map((item) => (
                <div key={item.id} className="w-full flex-shrink-0">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
                    {/* Image */}
                    <div className="relative group">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-64 lg:h-80 object-cover rounded-xl transition-transform duration-300 group-hover:scale-105 pointer-events-none"
                        draggable={false}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent rounded-xl"></div>
                      <div className="absolute top-4 left-4">
                        <span className="bg-purple-500/90 text-white px-3 py-1 rounded-full text-sm font-medium">
                          {item.category}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex flex-col justify-center">
                      <div className="flex items-center gap-2 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={16}
                            className={`${
                              i < item.rating ? 'text-yellow-400 fill-current' : 'text-slate-600'
                            }`}
                          />
                        ))}
                        <span className="text-slate-400 text-sm ml-2">({item.rating}/5)</span>
                      </div>

                      <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
                        {item.title}
                      </h3>
                      
                      <p className="text-slate-300 mb-6 leading-relaxed text-lg">
                        {item.description}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="text-3xl font-bold text-emerald-400">
                          {item.price}
                        </div>
                        <button className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-slate-800/80 hover:bg-slate-700/80 text-white p-3 rounded-full transition-all duration-200 backdrop-blur-sm border border-slate-600/50 hover:border-slate-500/50 z-10"
          >
            <ChevronLeft size={24} />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-slate-800/80 hover:bg-slate-700/80 text-white p-3 rounded-full transition-all duration-200 backdrop-blur-sm border border-slate-600/50 hover:border-slate-500/50 z-10"
          >
            <ChevronRight size={24} />
          </button>

          {/* Dots indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {portfolioItems.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  index === currentSlide
                    ? 'bg-purple-500 scale-125'
                    : 'bg-slate-600 hover:bg-slate-500'
                }`}
              />
            ))}
          </div>

          {/* Auto-play indicator */}
          <div className="flex justify-center mt-4">
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              <div className={`w-2 h-2 rounded-full ${isAutoPlaying ? 'bg-emerald-400 animate-pulse' : 'bg-slate-600'}`}></div>
              {isAutoPlaying ? 'Auto-playing' : 'Paused'}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}