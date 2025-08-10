import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, Gift, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useKeyboardNavigation } from '@/hooks/useKeyboardNavigation';
import { useImagePreloader } from '@/hooks/useImagePreloader';
import { useIsMobile } from '@/hooks/use-mobile';
import { Mail, Phone } from 'lucide-react';
import OptimizedImage from '@/components/OptimizedImage';

const Index = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const isMobile = useIsMobile();

  // Preload all images used in the catalog
  const allImages = [
    "/lovable-uploads/50218529-2ae8-4ca5-93f4-a01276890a19.png",
    "/lovable-uploads/789a4dc5-e923-4e47-9c55-3256b88c32b5.png",
    "/lovable-uploads/769f9795-353e-4916-a10b-ac29c41b6712.png",
    "/lovable-uploads/0204e850-8caf-49d6-a8eb-a4a29dbf6453.png",
    "/lovable-uploads/57232927-ddea-4ac1-94c9-eea15bcc119e.png",
    "/lovable-uploads/79726a59-599e-4eb0-a2a8-41f354fe4150.png",
    "/lovable-uploads/9629d76a-2267-45d3-a564-70e9124e6d6c.png",
    "/lovable-uploads/9352ce6e-8afb-4de7-8c3d-961f32f13ba5.png",
    "/lovable-uploads/80399762-4030-4e9f-88fa-789976f9eaad.png",
    "/lovable-uploads/03f43b31-ebef-4efb-9005-82141e5788ff.png",
    "/lovable-uploads/db6f21de-c57d-48e4-831a-2cbe908394d9.png",
    "/lovable-uploads/5bf7d5ec-c7fd-4c8c-a46e-faac327836d0.png"
  ];

  useImagePreloader(allImages);

  const nextPage = () => {
    if (currentPage < pages.length - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const goToPage = (index: number) => {
    setCurrentPage(index);
  };

  const pages = [
    // Cover Page
    {
      id: 'cover',
      content: (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-25 to-yellow-50 flex items-center justify-center p-4 sm:p-8 pb-24 sm:pb-32 relative overflow-hidden">
          {/* Subtle decorative elements - adjusted for mobile */}
          <div className="absolute inset-0 overflow-hidden opacity-30">
            <Sparkles className="absolute top-16 sm:top-32 left-16 sm:left-32 text-yellow-400 w-4 h-4 sm:w-6 sm:h-6 animate-pulse" />
            <Gift className="absolute top-24 sm:top-48 right-24 sm:right-48 text-pink-400 w-3 h-3 sm:w-5 sm:h-5" />
            <Star className="absolute bottom-24 sm:bottom-48 left-24 sm:left-48 text-purple-400 w-3 h-3 sm:w-5 sm:h-5 animate-pulse" />
            <Sparkles className="absolute bottom-16 sm:bottom-32 right-16 sm:right-32 text-emerald-400 w-3 h-3 sm:w-4 sm:h-4" />
          </div>
          
          <div className="text-center max-w-4xl relative z-10 px-4">
            <div className="mb-8 sm:mb-12 relative">
              {/* Gift icon at the top */}
              <div className="flex justify-center mb-6 sm:mb-8">
                <div className="w-16 h-16 sm:w-20 sm:h-20">
                  <OptimizedImage 
                    src="/lovable-uploads/2e4def87-0e46-4bb8-84b2-47a81735f014.png" 
                    alt="GoodGifts Icon"
                    fallbackIcon={<Gift className="text-purple-600 w-8 h-8 sm:w-10 sm:h-10" />}
                  />
                </div>
              </div>
              
              <h1 className="text-5xl sm:text-6xl lg:text-8xl font-light bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text text-transparent mb-6 sm:mb-8 tracking-tight">
                GoodGifts
              </h1>
              <div className="absolute -top-4 sm:-top-6 -right-4 sm:-right-6 opacity-60">
                <Sparkles className="text-yellow-500 w-6 h-6 sm:w-8 sm:h-8" />
              </div>
            </div>
            
            <p className="text-xl sm:text-2xl lg:text-3xl text-purple-800 mb-8 sm:mb-12 font-medium tracking-wide">
              Celebrating People, Strengthening Connections
            </p>
            
            <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-6 sm:p-10 shadow-xl border border-purple-100">
              <div className="flex items-center justify-center mb-4 sm:mb-6">
                <Gift className="text-emerald-600 w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3" />
                <p className="text-gray-800 text-lg sm:text-xl font-medium">Digital Catalog 2025</p>
                <Gift className="text-emerald-600 w-5 h-5 sm:w-6 sm:h-6 ml-2 sm:ml-3" />
              </div>
              <p className="text-base sm:text-lg text-pink-700 mb-4 sm:mb-6 font-normal max-w-2xl mx-auto leading-relaxed">
                Thoughtful gifts are made easy for work, for life, for every milestone
              </p>
              <div className="flex justify-center space-x-2 sm:space-x-3">
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                <div className="w-2 h-2 bg-pink-400 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
                <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    
    {
      id: 'about',
      content: (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-25 to-yellow-50 p-4 sm:p-8 pb-24 sm:pb-32 flex items-center relative overflow-hidden">
          {/* Subtle floating elements - adjusted for mobile */}
          <Sparkles className="absolute top-12 sm:top-24 right-16 sm:right-32 text-yellow-400 w-4 h-4 sm:w-5 sm:h-5 opacity-40" />
          <Gift className="absolute bottom-16 sm:bottom-32 left-12 sm:left-24 text-pink-400 w-4 h-4 sm:w-5 sm:h-5 opacity-40" />
          
          <div className="max-w-5xl mx-auto relative z-10">
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text text-transparent mb-4 sm:mb-6 tracking-tight">
                About GoodGifts
              </h2>
              <div className="flex justify-center">
                <div className="w-16 sm:w-20 h-0.5 bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-400"></div>
              </div>
            </div>
            
            <div className="space-y-6 sm:space-y-8 text-base sm:text-lg text-gray-700 leading-relaxed">
              <p className="text-center text-lg sm:text-xl font-light max-w-4xl mx-auto">
                At GoodGifts, we believe that the best gifts go beyond "thank you." They tell people they matter — 
                whether they're employees, clients, partners, friends, or family. We make it easy for businesses and individuals 
                to give high-quality, customizable gifts that feel personal, purposeful, and memorable.
              </p>
              
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 sm:p-12 mt-8 sm:mt-12 shadow-lg border border-purple-100 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center justify-center mb-6 sm:mb-8">
                  <Star className="text-yellow-500 w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3" />
                  <h3 className="text-xl sm:text-2xl font-medium bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text text-transparent">
                    What We Offer
                  </h3>
                  <Star className="text-yellow-500 w-5 h-5 sm:w-6 sm:h-6 ml-2 sm:ml-3" />
                </div>
                
                <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                  {[
                    "Curated Gift Items for Every Occasion",
                    "Personalization with Logos or Messages", 
                    "Bulk Orders & Custom Bundles",
                    "Reliable Sourcing & Quality Materials",
                    "Low Minimums | On-Time Delivery"
                  ].map((item, index) => (
                    <div key={index} className="flex items-center text-base sm:text-lg hover:translate-x-2 transition-transform duration-200">
                      <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mr-3 sm:mr-4 flex-shrink-0"></div>
                      <span className="font-normal text-purple-800">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },

    {
      id: 'corporate',
      content: (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-purple-25 to-indigo-50 p-4 sm:p-8 pb-24 sm:pb-32 relative overflow-hidden">
          {/* Subtle decorative elements - adjusted for mobile */}
          <Gift className="absolute top-16 sm:top-32 left-16 sm:left-32 text-purple-400 w-4 h-4 sm:w-5 sm:h-5 opacity-40" />
          <Sparkles className="absolute top-24 sm:top-48 right-12 sm:right-24 text-indigo-400 w-3 h-3 sm:w-4 sm:h-4 opacity-40" />
          <Star className="absolute bottom-24 sm:bottom-48 right-24 sm:right-48 text-purple-400 w-4 h-4 sm:w-5 sm:h-5 opacity-40" />
          
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="text-center mb-12 sm:mb-16">
              <div className="flex items-center justify-center mb-4 sm:mb-6">
                <Gift className="text-purple-600 w-6 h-6 sm:w-8 sm:h-8 mr-2 sm:mr-4" />
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent tracking-tight">
                  CORPORATE GIFTING
                </h2>
                <Gift className="text-purple-600 w-6 h-6 sm:w-8 sm:h-8 ml-2 sm:ml-4" />
              </div>
              <p className="text-lg sm:text-xl text-purple-800 font-light mb-4 sm:mb-6">Strengthen teams. Impress clients. Celebrate company milestones.</p>
              <div className="flex justify-center">
                <div className="w-20 sm:w-24 h-0.5 bg-gradient-to-r from-purple-400 to-indigo-400"></div>
              </div>
            </div>
            
            <h3 className="text-xl sm:text-2xl font-medium text-purple-900 mb-8 sm:mb-12 text-center flex items-center justify-center">
              <Sparkles className="text-yellow-500 w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3" />
              Popular Corporate Gift Ideas
              <Sparkles className="text-yellow-500 w-4 h-4 sm:w-5 sm:h-5 ml-2 sm:ml-3" />
            </h3>
            
            <div className={`grid ${isMobile ? 'grid-cols-1 gap-6' : 'md:grid-cols-2 lg:grid-cols-3 gap-8'} mb-12 sm:mb-16`}>
              {[
                {
                  title: "Canvas Tote Bag",
                  image: "/lovable-uploads/50218529-2ae8-4ca5-93f4-a01276890a19.png",
                  description: "12oz two-tone canvas | 1-color logo print",
                  features: "Durable & eco-friendly",
                  details: "Size: 42×32×12cm | MOQ: 100 pcs"
                },
                {
                  title: "Insulated Tumbler", 
                  image: "/lovable-uploads/789a4dc5-e923-4e47-9c55-3256b88c32b5.png",
                  description: "24oz sleek tumbler with custom logo",
                  features: "Hot or cold drinks on-the-go",
                  details: "MOQ: 100 pcs"
                },
                {
                  title: "Canvas Travel Organizers",
                  image: "/lovable-uploads/769f9795-353e-4916-a10b-ac29c41b6712.png",
                  description: "Available in S/M/L | Custom printed",
                  features: "Ideal for welcome kits",
                  details: "MOQ: 100 pcs"
                },
                {
                  title: "3-in-1 USB Cable",
                  image: "/lovable-uploads/0204e850-8caf-49d6-a8eb-a4a29dbf6453.png",
                  description: "Fast-charging cable | Type-C, Micro, Lightning", 
                  features: "Compact & useful",
                  details: "MOQ: 50 pcs"
                },
                {
                  title: "Mini Fan",
                  image: "/lovable-uploads/57232927-ddea-4ac1-94c9-eea15bcc119e.png",
                  description: "Rechargeable, 3-speed | Logo printed",
                  features: "Great for events", 
                  details: "MOQ: 50 pcs"
                },
                {
                  title: "Foldable Digital Fan",
                  image: "/lovable-uploads/79726a59-599e-4eb0-a2a8-41f354fe4150.png",
                  description: "5-speed, digital display, rechargeable",
                  features: "Premium client or exec gift",
                  details: "MOQ: 50 pcs"
                }
              ].map((item, index) => (
                <Card key={index} className="group hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 bg-white/95 backdrop-blur-sm border border-purple-100 hover:border-indigo-200">
                  <CardContent className={`${isMobile ? 'p-6' : 'p-8'}`}>
                    <div className="text-center mb-4 sm:mb-6">
                      <div className={`${isMobile ? 'w-32 h-32' : 'w-40 h-40'} bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl mx-auto mb-4 sm:mb-6 flex items-center justify-center border border-purple-100 group-hover:scale-105 transition-transform duration-300 overflow-hidden`}>
                        <OptimizedImage 
                          src={item.image} 
                          alt={item.title}
                          fallbackIcon={<Gift className="text-purple-400 w-8 h-8 sm:w-12 sm:h-12" />}
                        />
                      </div>
                      <h4 className={`${isMobile ? 'text-base' : 'text-lg'} font-medium text-gray-900 mb-3`}>{item.title}</h4>
                    </div>
                    <div className={`${isMobile ? 'text-sm' : 'text-sm'} text-gray-600 space-y-2 sm:space-y-3 leading-relaxed`}>
                      <p className="font-light">{item.description}</p>
                      <p className="text-emerald-600 font-medium">✓ {item.features}</p>
                      <p className="text-gray-500 text-xs">{item.details}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* New section at the bottom - mobile optimized */}
            <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-6 sm:p-10 text-center border border-purple-100 shadow-lg">
              <div className="flex items-center justify-center mb-4 sm:mb-6">
                <Sparkles className="text-yellow-500 w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3" />
                <Gift className="text-purple-500 w-5 h-5 sm:w-6 sm:h-6 mr-1 sm:mr-2" />
                <Star className="text-indigo-500 w-5 h-5 sm:w-6 sm:h-6 ml-1 sm:ml-2" />
                <Sparkles className="text-yellow-500 w-5 h-5 sm:w-6 sm:h-6 ml-2 sm:ml-3" />
              </div>
              <h3 className="text-xl sm:text-2xl font-medium bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent mb-4 sm:mb-6">
                Looking for something specific?
              </h3>
              <p className="text-base sm:text-lg text-purple-800 font-light leading-relaxed max-w-4xl mx-auto">
                These are just some ideas to get you started! Let us know what you need and we will source it for you or give you creative ideas based on your budget. Every company is unique, and we love creating custom solutions that perfectly match your vision and values.
              </p>
            </div>
          </div>
        </div>
      )
    },

    {
      id: 'personal',
      content: (
        <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-25 to-pink-25 p-4 sm:p-8 pb-24 sm:pb-32 relative overflow-hidden">
          {/* Subtle decorative elements - adjusted for mobile */}
          <Star className="absolute top-12 sm:top-24 left-12 sm:left-24 text-pink-400 w-4 h-4 sm:w-5 sm:h-5 opacity-40" />
          <Sparkles className="absolute top-20 sm:top-40 right-16 sm:right-32 text-rose-400 w-3 h-3 sm:w-4 sm:h-4 opacity-40" />
          <Gift className="absolute bottom-16 sm:bottom-32 left-16 sm:left-32 text-pink-400 w-4 h-4 sm:w-5 sm:h-5 opacity-40" />
          
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="text-center mb-12 sm:mb-16">
              <div className="flex items-center justify-center mb-4 sm:mb-6">
                <Star className="text-pink-600 w-6 h-6 sm:w-8 sm:h-8 mr-2 sm:mr-4" />
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent tracking-tight">
                  PERSONAL GIFTING
                </h2>
                <Star className="text-pink-600 w-6 h-6 sm:w-8 sm:h-8 ml-2 sm:ml-4" />
              </div>
              <p className="text-lg sm:text-xl text-pink-800 font-light mb-6 sm:mb-8">Celebrate life's big and small moments with heart.</p>
              
              <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-6 sm:p-8 mb-8 sm:mb-12 border border-pink-100 shadow-lg max-w-4xl mx-auto">
                <div className="flex items-center justify-center mb-4 sm:mb-6">
                  <Sparkles className="text-yellow-500 w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                  <h3 className="text-lg sm:text-xl font-medium text-pink-900">Perfect for:</h3>
                  <Sparkles className="text-yellow-500 w-4 h-4 sm:w-5 sm:h-5 ml-2" />
                </div>
                <div className={`grid ${isMobile ? 'grid-cols-2 gap-3' : 'grid-cols-2 md:grid-cols-4 gap-4'} text-sm text-pink-800`}>
                  {[
                    "🎂 Birthdays", "💕 Anniversaries", "👰 Weddings & Entourage", "🎓 Graduations",
                    "👶 Baby Showers", "✝️ Christening", "🧑‍🏫 Teacher's Day", "🎄 Christmas Sets"
                  ].map((occasion, index) => (
                    <div key={index} className={`bg-gradient-to-r from-pink-50 to-rose-50 rounded-2xl ${isMobile ? 'p-2 text-xs' : 'p-3 text-sm'} text-center font-light hover:scale-105 transition-transform duration-200 border border-pink-100`}>
                      {occasion}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <h3 className="text-xl sm:text-2xl font-medium text-pink-900 mb-8 sm:mb-12 text-center flex items-center justify-center">
              <Sparkles className="text-yellow-500 w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3" />
              Popular Personal Gift Ideas
              <Sparkles className="text-yellow-500 w-4 h-4 sm:w-5 sm:h-5 ml-2 sm:ml-3" />
            </h3>
            
            <div className={`grid ${isMobile ? 'grid-cols-1 gap-6' : 'md:grid-cols-2 lg:grid-cols-3 gap-8'} mb-12 sm:mb-16`}>
              {[
                {
                  title: "Laser Engraved Personalized Jewelry",
                  image: "/lovable-uploads/9629d76a-2267-45d3-a564-70e9124e6d6c.png",
                  description: "Chic affirmation jewelry with inspiring words, custom names",
                  features: "Beautifully packaged, ready to gift",
                  details: "MOQ: 10",
                  special: "Perfect for: Birthdays, Milestones, Barkada keepsake, Weddings, Graduations"
                },
                {
                  title: "Beads Bracelet",
                  image: "/lovable-uploads/9352ce6e-8afb-4de7-8c3d-961f32f13ba5.png",
                  description: "Meaningful stones of your choice, plus a hidden message in the intention capsule",
                  features: "Beautifully packaged, ready to gift",
                  details: "MOQ: 10",
                  special: "Perfect for: Birthdays, Milestones, Barkada keepsake, Weddings, Graduations"
                },
                {
                  title: "Travel Organizer",
                  image: "/lovable-uploads/80399762-4030-4e9f-88fa-789976f9eaad.png",
                  description: "Canvas organizer available in S/M/L sizes",
                  features: "Perfect for organizing essentials",
                  details: "MOQ: 100 pcs",
                  special: "Perfect for: Birthdays, Travel lovers, Graduations"
                },
                {
                  title: "Mini Fan",
                  image: "/lovable-uploads/03f43b31-ebef-4efb-9005-82141e5788ff.png",
                  description: "Rechargeable, 3-speed fan with optional message card",
                  features: "Practical and thoughtful",
                  details: "MOQ: 50 pcs",
                  special: "Perfect for: Teacher's Day, Christmas"
                },
                {
                  title: "Tumbler Insulated",
                  image: "/lovable-uploads/db6f21de-c57d-48e4-831a-2cbe908394d9.png",
                  description: "24oz tumbler",
                  features: "Hot or cold drinks on-the-go",
                  details: "MOQ: 100 pcs",
                  special: "Perfect for: Birthdays, Christmas"
                },
                {
                  title: "Tote Bag",
                  image: "/lovable-uploads/5bf7d5ec-c7fd-4c8c-a46e-faac327836d0.png",
                  description: "Classic canvas tote",
                  features: "Durable & eco-friendly",
                  details: "MOQ: 100 pcs",
                  special: "Perfect for: Birthday, Anniversaries, Weddings"
                }
              ].map((item, index) => (
                <Card key={index} className="group hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 bg-white/95 backdrop-blur-sm border border-pink-100 hover:border-rose-200">
                  <CardContent className={`${isMobile ? 'p-6' : 'p-8'}`}>
                    <div className="text-center mb-4 sm:mb-6">
                      <div className={`${isMobile ? 'w-32 h-32' : 'w-40 h-40'} bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl mx-auto mb-4 sm:mb-6 flex items-center justify-center border border-pink-100 group-hover:scale-105 transition-transform duration-300 overflow-hidden`}>
                        <OptimizedImage 
                          src={item.image} 
                          alt={item.title}
                          fallbackIcon={<Gift className="text-pink-400 w-8 h-8 sm:w-12 sm:h-12" />}
                        />
                      </div>
                      <h4 className={`${isMobile ? 'text-base' : 'text-lg'} font-medium text-gray-900 mb-3`}>{item.title}</h4>
                    </div>
                    <div className={`${isMobile ? 'text-sm' : 'text-sm'} text-gray-600 space-y-2 sm:space-y-3 leading-relaxed`}>
                      <p className="font-light">{item.description}</p>
                      <p className="text-emerald-600 font-medium">✓ {item.features}</p>
                      <p className="text-gray-500 text-xs">{item.details}</p>
                      {item.special && (
                        <p className="text-pink-700 font-light bg-pink-50 p-2 sm:p-3 rounded-xl border border-pink-100 text-xs">{item.special}</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Enhanced Create Your Own Gift Set Section - mobile optimized */}
            <div className="bg-gradient-to-br from-white via-pink-25 to-rose-25 rounded-3xl p-6 sm:p-12 border border-pink-200 shadow-xl">
              <div className="text-center mb-8 sm:mb-12">
                <div className="flex items-center justify-center mb-4 sm:mb-6">
                  <Sparkles className="text-yellow-500 w-6 h-6 sm:w-8 sm:h-8 mr-2 sm:mr-4 animate-pulse" />
                  <Gift className="text-pink-500 w-8 h-8 sm:w-10 sm:h-10 mr-2 sm:mr-3" />
                  <h3 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-pink-600 via-rose-600 to-purple-600 bg-clip-text text-transparent">
                    Create Your Own Gift Set
                  </h3>
                  <Gift className="text-pink-500 w-8 h-8 sm:w-10 sm:h-10 ml-2 sm:ml-3" />
                  <Sparkles className="text-yellow-500 w-6 h-6 sm:w-8 sm:h-8 ml-2 sm:ml-4 animate-pulse" />
                </div>
                <p className="text-lg sm:text-xl text-pink-800 font-light mb-6 sm:mb-8 max-w-3xl mx-auto leading-relaxed">
                  Tell us about the occasion, your ideas, and budget, and we will create one for you.
                </p>
              </div>

              {/* Gift Set Mockups - mobile optimized */}
              <div className={`grid ${isMobile ? 'grid-cols-1 gap-6' : 'md:grid-cols-3 gap-8'} mb-8 sm:mb-12`}>
                {[
                  {
                    title: "Wedding Party Set",
                    items: ["Personalized Jewelry", "Canvas Tote", "Thank You Card"],
                    occasion: "👰 Perfect for bridesmaids & groomsmen",
                    gradient: "from-pink-100 to-rose-100"
                  },
                  {
                    title: "Reunion/Graduation Set",
                    items: ["Travel Organizer", "Tumbler", "Custom Message"],
                    occasion: "🎓 Celebrate achievements together",
                    gradient: "from-purple-100 to-pink-100"
                  },
                  {
                    title: "Christmas Set",
                    items: ["Mini Fan", "Tote Bag", "Holiday Greeting"],
                    occasion: "🎄 Spread holiday cheer",
                    gradient: "from-yellow-100 to-pink-100"
                  }
                ].map((set, index) => (
                  <Card key={index} className="group hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 bg-white/90 backdrop-blur-sm border-2 border-pink-200 hover:border-rose-300">
                    <CardContent className={`${isMobile ? 'p-6' : 'p-8'}`}>
                      <div className={`${isMobile ? 'w-16 h-16' : 'w-20 h-20'} bg-gradient-to-br ${set.gradient} rounded-2xl mx-auto mb-4 sm:mb-6 flex items-center justify-center border-2 border-pink-200 group-hover:scale-110 transition-transform duration-300`}>
                        <Gift className={`text-pink-600 ${isMobile ? 'w-8 h-8' : 'w-10 h-10'}`} />
                      </div>
                      <h4 className={`${isMobile ? 'text-base' : 'text-lg'} font-bold text-gray-900 mb-3 sm:mb-4 text-center`}>{set.title}</h4>
                      <div className="space-y-2 mb-3 sm:mb-4">
                        {set.items.map((item, itemIndex) => (
                          <div key={itemIndex} className={`flex items-center ${isMobile ? 'text-sm' : 'text-sm'} text-gray-700`}>
                            <div className="w-2 h-2 bg-pink-400 rounded-full mr-3 flex-shrink-0"></div>
                            {item}
                          </div>
                        ))}
                      </div>
                      <p className={`text-pink-700 font-medium ${isMobile ? 'text-sm' : 'text-sm'} bg-pink-50 p-2 sm:p-3 rounded-xl border border-pink-100 text-center`}>
                        {set.occasion}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Call to Action - mobile optimized */}
              <div className="text-center bg-white/90 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-pink-100 shadow-lg">
                <div className="flex items-center justify-center mb-3 sm:mb-4">
                  <Star className="text-yellow-500 w-5 h-5 sm:w-6 sm:h-6 mr-2 animate-pulse" />
                  <h4 className="text-lg sm:text-xl font-bold text-pink-900">✨ The Possibilities Are Endless!</h4>
                  <Star className="text-yellow-500 w-5 h-5 sm:w-6 sm:h-6 ml-2 animate-pulse" />
                </div>
                <p className="text-base sm:text-lg text-pink-800 font-light leading-relaxed mb-4 sm:mb-6">
                  Every celebration is unique, and we love creating custom solutions that perfectly match your vision and heartfelt intentions.
                  From intimate gatherings to grand celebrations, we'll help you create gift sets that tell your story.
                </p>
                <div className="flex justify-center space-x-2">
                  <div className="w-3 h-3 bg-pink-400 rounded-full animate-pulse"></div>
                  <div className="w-3 h-3 bg-rose-400 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
                  <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },

    {
      id: 'order',
      content: (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-25 to-yellow-50 p-4 sm:p-8 pb-24 sm:pb-32 flex items-center relative overflow-hidden">
          {/* Subtle decorative elements - adjusted for mobile */}
          <Sparkles className="absolute top-16 sm:top-32 left-16 sm:left-32 text-yellow-400 w-4 h-4 sm:w-5 sm:h-5 opacity-40" />
          <Star className="absolute bottom-16 sm:bottom-32 right-16 sm:right-32 text-pink-400 w-4 h-4 sm:w-5 sm:h-5 opacity-40" />
          <Gift className="absolute top-2/3 right-12 sm:right-24 text-purple-400 w-3 h-3 sm:w-4 sm:h-4 opacity-40" />
          
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="mb-12 sm:mb-16 text-center">
              <div className="flex items-center justify-center mb-6 sm:mb-8">
                <Sparkles className="text-yellow-500 w-6 h-6 sm:w-8 sm:h-8 mr-2 sm:mr-4" />
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text text-transparent tracking-tight">
                  HOW TO ORDER
                </h2>
                <Sparkles className="text-yellow-500 w-6 h-6 sm:w-8 sm:h-8 ml-2 sm:ml-4" />
              </div>
              <div className="flex justify-center">
                <div className="w-20 sm:w-24 h-0.5 bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-400"></div>
              </div>
            </div>
            
            <div className={`grid ${isMobile ? 'grid-cols-1 gap-8' : 'md:grid-cols-3 gap-12'} mb-12 sm:mb-16`}>
              {[
                {
                  step: "01",
                  title: "Tell us about your gift requirements", 
                  description: "Fill out the form below with your gift needs"
                },
                {
                  step: "02",
                  title: "Send your logo or message",
                  description: "We'll create a design mockup"
                },
                {
                  step: "03", 
                  title: "Confirm & relax",
                  description: "We handle production and delivery"
                }
              ].map((step, index) => (
                <Card key={index} className="group hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 bg-white/95 backdrop-blur-sm border border-purple-100 hover:border-pink-200">
                  <CardContent className={`${isMobile ? 'p-8' : 'p-10'} text-center`}>
                    <div className={`${isMobile ? 'text-4xl' : 'text-5xl'} font-light text-gray-300 mb-6 sm:mb-8 group-hover:text-purple-300 transition-colors duration-300`}>
                      {step.step}
                    </div>
                    <h3 className={`${isMobile ? 'text-lg' : 'text-xl'} font-medium bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text text-transparent mb-3 sm:mb-4`}>
                      {step.title}
                    </h3>
                    <p className={`text-purple-800 font-light leading-relaxed ${isMobile ? 'text-sm' : 'text-base'}`}>{step.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Contact Information */}
            <Card className="bg-white/95 backdrop-blur-sm border border-purple-100 shadow-lg">
              <CardContent className="p-10">
                <div className="text-center mb-8">
                  <div className="flex items-center justify-center mb-6">
                    <Gift className="text-purple-600 w-8 h-8 mr-4" />
                    <h3 className="text-2xl font-medium bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text text-transparent">
                      Let's Create Something Memorable
                    </h3>
                    <Gift className="text-purple-600 w-8 h-8 ml-4" />
                  </div>
                  <p className="text-lg text-purple-700 font-light mb-8">
                    Whether you're celebrating one or a hundred, we're here to make gifting simple and special.
                  </p>
                </div>

                <div className="space-y-6">
                  {[
                    { icon: Mail, title: "Email", contact: "hello.goodgiftsph@gmail.com" },
                    { icon: Phone, title: "Phone", contact: "09166427368" }
                  ].map((item, index) => (
                    <div key={index} className="flex items-center p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl border border-purple-100 hover:shadow-md transition-all duration-200">
                      <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center border border-purple-200 mr-4">
                        <item.icon className="w-6 h-6 text-purple-600" />
                      </div>
                      <div>
                        <h4 className="font-medium text-purple-900">{item.title}</h4>
                        <p className="text-purple-700 font-light">{item.contact}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 text-center bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100">
                  <div className="flex items-center justify-center mb-4">
                    <Sparkles className="text-yellow-500 w-5 h-5 mr-2" />
                    <h4 className="text-lg font-medium text-purple-900">Ready to get started?</h4>
                    <Sparkles className="text-yellow-500 w-5 h-5 ml-2" />
                  </div>
                  <p className="text-purple-700 font-light">
                    Contact us today and let's create the perfect gifts for your occasion!
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )
    }
  ];

  // Add keyboard navigation
  useKeyboardNavigation({
    onNext: nextPage,
    onPrevious: prevPage,
  });

  return (
    <div className="relative overflow-hidden">
      {/* Page Content */}
      <div className="transition-transform duration-500 ease-in-out">
        {pages[currentPage].content}
      </div>

      {/* Navigation Controls - Mobile optimized */}
      <div className={`fixed ${isMobile ? 'bottom-6' : 'bottom-12'} left-1/2 transform -translate-x-1/2 z-50`}>
        <div className={`bg-white/98 backdrop-blur-sm rounded-full ${isMobile ? 'px-4 py-3' : 'px-8 py-4'} shadow-xl flex items-center ${isMobile ? 'space-x-4' : 'space-x-6'} border border-purple-100`}>
          <Button
            onClick={prevPage}
            variant="outline"
            size="icon"
            className={`rounded-full border border-purple-200 hover:border-purple-400 hover:bg-purple-25 transition-all duration-200 ${isMobile ? 'w-8 h-8' : 'w-10 h-10'}`}
            disabled={currentPage === 0}
          >
            <ChevronLeft className={`${isMobile ? 'w-3 h-3' : 'w-4 h-4'}`} />
          </Button>
          
          {/* Page Indicators - Mobile optimized */}
          <div className={`flex ${isMobile ? 'space-x-2' : 'space-x-3'}`}>
            {pages.map((_, index) => (
              <button
                key={index}
                onClick={() => goToPage(index)}
                className={`${isMobile ? 'w-2 h-2' : 'w-3 h-3'} rounded-full transition-all duration-300 hover:scale-125 ${
                  index === currentPage 
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 shadow-md' 
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
          
          <Button
            onClick={nextPage}
            variant="outline"
            size="icon"
            className={`rounded-full border border-purple-200 hover:border-purple-400 hover:bg-purple-25 transition-all duration-200 ${isMobile ? 'w-8 h-8' : 'w-10 h-10'}`}
            disabled={currentPage === pages.length - 1}
          >
            <ChevronRight className={`${isMobile ? 'w-3 h-3' : 'w-4 h-4'}`} />
          </Button>
        </div>
      </div>

      {/* Page Counter - Mobile optimized */}
      <div className={`fixed ${isMobile ? 'top-4 right-4' : 'top-8 right-8'} z-50`}>
        <div className={`bg-white/98 backdrop-blur-sm rounded-2xl ${isMobile ? 'px-4 py-2' : 'px-6 py-3'} shadow-xl border border-purple-100`}>
          <span className={`${isMobile ? 'text-xs' : 'text-sm'} font-medium bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent`}>
            {currentPage + 1} / {pages.length}
          </span>
        </div>
      </div>

      {/* Keyboard Navigation Hint - Hide on mobile, adjust positioning */}
      {!isMobile && (
        <div className="fixed bottom-12 right-8 z-50">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs px-4 py-2 rounded-2xl shadow-lg border border-white/20">
            <div className="flex items-center">
              <Sparkles className="w-3 h-3 mr-1" />
              Use ← → keys to navigate
              <Sparkles className="w-3 h-3 ml-1" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Index;
