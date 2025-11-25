import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Calendar, Clock, Sparkles, Heart, Star, ArrowRight, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";

// Using placeholder images from a free image service
const serviceData = [
  {
    id: 1,
    title: "Nail Artistry",
    description: "Expert nail design and care for stunning, healthy nails with the latest trends and techniques.",
    price: "From $35",
    icon: <Sparkles className="w-6 h-6 text-pink-400" />,
    bgColor: "bg-pink-900/30",
    borderColor: "border-pink-800/50",
    textColor: "text-pink-300",
    image: "https://images.unsplash.com/photo-1604654894610-d4ffb7acb133?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Makeup Services",
    description: "Professional makeup for any occasion, from natural beauty to glamorous transformations.",
    price: "From $45",
    icon: <Heart className="w-6 h-6 text-rose-400" />,
    bgColor: "bg-rose-900/30",
    borderColor: "border-rose-800/50",
    textColor: "text-rose-300",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Massage Therapy",
    description: "Therapeutic massage for ultimate relaxation, stress relief, and wellness.",
    price: "From $65",
    icon: <Sparkles className="w-6 h-6 text-purple-400" />,
    bgColor: "bg-purple-900/30",
    borderColor: "border-purple-800/50",
    textColor: "text-purple-300",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "Skincare Treatment",
    description: "Luxurious facials and treatments for radiant, glowing skin.",
    price: "From $55",
    icon: <Star className="w-6 h-6 text-amber-400" />,
    bgColor: "bg-amber-900/30",
    borderColor: "border-amber-800/50",
    textColor: "text-amber-300",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1000&auto=format&fit=crop"
  }
];

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6 }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const Booking = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeService, setActiveService] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollTimeout = useRef<NodeJS.Timeout>();

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Auto-rotate services with pause on hover
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (!isScrolling) {
      interval = setInterval(() => {
        setActiveService((prev) => (prev + 1) % serviceData.length);
      }, 5000);
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isScrolling]);
  
  // Handle smooth scroll for anchor links
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'A' && target.getAttribute('href')?.startsWith('#')) {
        e.preventDefault();
        const targetId = target.getAttribute('href');
        const targetElement = document.querySelector(targetId as string);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };
    
    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  return (
    <section id="booking" className="relative w-full overflow-hidden py-12 sm:py-16 lg:py-24 bg-gradient-to-b from-gray-900 to-gray-800">
      {/* Preload all service images */}
      <div className="hidden">
        {serviceData.map(service => (
          <img key={`preload-${service.id}`} src={service.image} alt="" aria-hidden="true" />
        ))}
      </div>
      <div className="w-full px-4 sm:px-6 lg:px-8 mx-auto" style={{ contain: 'paint' }}>
        <motion.div 
          className="text-center mb-12 sm:mb-16 px-4"
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.6 }
            }
          }}
        >
          <span className="text-pink-400 font-medium text-sm sm:text-base mb-3 inline-block">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-4 text-white">
            Indulge in <span className="text-pink-400">Beauty & Relaxation</span>
          </h2>
          <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto">
            Experience personalized beauty treatments designed to make you look and feel your absolute best.
          </p>
        </motion.div>

        {/* Service Showcase */}
        <div 
          id="services"
          className="relative w-full h-[400px] sm:h-[500px] lg:h-[600px] rounded-xl sm:rounded-2xl overflow-hidden mb-12 sm:mb-16 shadow-2xl shadow-black/50 mx-auto"
          style={{
            perspective: '1000px',
            transformStyle: 'preserve-3d',
            backfaceVisibility: 'hidden',
            willChange: 'transform'
          }}
          onMouseEnter={() => setIsScrolling(true)}
          onMouseLeave={() => setIsScrolling(false)}
        >
          {serviceData.map((service, index) => (
            <div
              key={service.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${activeService === index ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
              style={{
                backgroundImage: `linear-gradient(to right, rgba(17, 24, 39, 0.9) 0%, rgba(17, 24, 39, 0.8) 60%, rgba(17, 24, 39, 0.4) 100%), url(${service.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                backfaceVisibility: 'hidden',
                transform: 'translateZ(0)',
                willChange: 'opacity, transform',
                transitionProperty: 'opacity',
                transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)'
              }}
            >
              <div className="container mx-auto h-full flex items-center px-4 sm:px-6 lg:px-8">
                <div className="w-full max-w-md bg-gray-800/90 backdrop-blur-sm p-6 sm:p-8 rounded-xl shadow-lg border border-gray-700/50">
                  <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl ${service.bgColor} flex items-center justify-center mb-4 sm:mb-6`}>
                    {service.icon}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-display font-bold mb-3 sm:mb-4 text-white">{service.title}</h3>
                  <p className="text-gray-300 text-sm sm:text-base mb-4 sm:mb-6">{service.description}</p>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <span className={`text-lg sm:text-xl font-bold ${service.textColor}`}>{service.price}</span>
                    <Button 
                      className="group w-full sm:w-auto" 
                      variant="outline"
                      onClick={() => {
                        const subject = `Booking Request - ${service.title}`;
                        window.location.href = `mailto:kawerifytech@gmail.com?subject=${encodeURIComponent(subject)}`;
                      }}
                    >
                      Book Now
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {serviceData.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setActiveService(index);
                  setIsScrolling(true);
                  if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
                  scrollTimeout.current = setTimeout(() => setIsScrolling(false), 3000);
                }}
                className={`h-2 sm:h-3 rounded-full transition-all ${activeService === index ? 'bg-pink-500 w-6 sm:w-8' : 'bg-pink-200/50 w-3 sm:w-4'}`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Service Grid */}
        <motion.div 
          className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-20 mx-auto"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {serviceData.map((service, index) => (
            <motion.div
              key={service.id}
              variants={fadeInUp}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="h-full"
            >
              <Card className={`h-full border-2 border-gray-700/50 hover:border-pink-400/50 transition-all duration-300 overflow-hidden group bg-gray-800/50`}>
                <div className="h-40 sm:h-48 overflow-hidden">
                  <motion.div 
                    className="h-full w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ 
                      backgroundImage: `url(${service.image})`,
                      backgroundPosition: 'center',
                      backgroundSize: 'cover'
                    }}
                  />
                </div>
                <CardHeader className="p-4 sm:p-6">
                  <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg ${service.bgColor} flex items-center justify-center mb-3 sm:mb-4`}>
                    {service.icon}
                  </div>
                  <CardTitle className="text-lg sm:text-xl font-display text-white">{service.title}</CardTitle>
                  <CardDescription className="text-gray-300 text-sm sm:text-base">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-4 sm:p-6 pt-0">
                  <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <span className={`text-base sm:text-lg font-bold ${service.textColor}`}>{service.price}</span>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="group text-sm sm:text-base text-gray-300 hover:text-pink-400 px-0 sm:px-2 -ml-2 sm:ml-0"
                      asChild
                    >
                      <Link to={`/services/${service.title.toLowerCase().replace(/\s+/g, '-')}`}>
                        Learn more
                        <ChevronRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <div 
          className="w-full max-w-7xl mx-auto bg-gradient-to-r from-pink-500 to-rose-500 rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-12 text-white overflow-hidden"
        >
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium mb-4 sm:mb-6 text-white">
              <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
              Limited Time Offer
            </div>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold mb-3 sm:mb-4">
              Ready for a Glow-Up?
            </h3>
            <p className="text-pink-100 text-sm sm:text-base md:text-lg mb-6 sm:mb-8 max-w-2xl mx-auto">
              Book your first session today and receive a complimentary 15-minute consultation plus 10% off your first treatment.
            </p>
            
            <div className="w-full flex flex-wrap justify-center items-center gap-x-4 gap-y-2 mb-6 sm:mb-8">
              <div className="flex items-center gap-1.5 sm:gap-2 text-pink-100 text-xs sm:text-sm">
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                <span>Flexible scheduling</span>
              </div>
              <div className="hidden sm:block w-px h-5 bg-pink-300/50"></div>
              <div className="flex items-center gap-1.5 sm:gap-2 text-pink-100 text-xs sm:text-sm">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                <span>Personalized treatments</span>
              </div>
              <div className="hidden sm:block w-px h-5 bg-pink-300/50"></div>
              <div className="flex items-center gap-1.5 sm:gap-2 text-pink-100 text-xs sm:text-sm">
                <Star className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                <span>Luxury experience</span>
              </div>
            </div>
            
            <div className="w-full flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center max-w-md mx-auto">
              <Button
                size="lg"
                className="bg-white text-gray-900 hover:bg-white/90 px-6 sm:px-8 py-4 sm:py-6 text-base sm:text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group w-full sm:w-auto"
                onClick={() => window.location.href = 'mailto:kawerifytech@gmail.com?subject=Booking Request'}
              >
                Book Your Appointment
                <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white/30 text-white hover:bg-white/10 hover:border-white/50 px-6 sm:px-8 py-4 sm:py-6 text-base sm:text-lg font-medium rounded-full transition-all duration-300 w-full sm:w-auto"
                onClick={() => {
                  // Smooth scroll to services section
                  document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
                  setActiveService(0);
                }}
              >
                View All Services
              </Button>
            </div>
            
            <p className="text-xs sm:text-sm text-pink-100 mt-4 sm:mt-6">
              Prefer to chat? Call/WhatsApp us at{' '}
              <a 
                href="https://wa.me/263716264988" 
                target="_blank" 
                rel="noopener noreferrer"
                className="font-semibold hover:underline"
                onClick={(e) => e.stopPropagation()}
              >
                +263 71 626 4988
              </a>
            </p>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute -top-10 sm:-top-20 -right-10 sm:-right-20 w-32 sm:w-64 h-32 sm:h-64 bg-pink-900/20 rounded-full filter blur-xl sm:blur-3xl pointer-events-none -z-10"></div>
          <div className="absolute -bottom-10 sm:-bottom-20 -left-10 sm:-left-20 w-40 sm:w-80 h-40 sm:h-80 bg-purple-900/20 rounded-full filter blur-xl sm:blur-3xl pointer-events-none -z-10"></div>
        </div>
      </div>
    </section>
  );
};

export default Booking;
