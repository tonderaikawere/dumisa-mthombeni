import { Button } from "@/components/ui/button";
import { ArrowRight, Clock, Sparkles, Activity, Heart, Zap } from "lucide-react";
import { Link } from "react-router-dom";

// You can use React Helmet or a similar library for managing document head in Vite
// For now, we'll just define the title and description as constants
const pageTitle = "Massage Therapy | Relaxation & Wellness";
const pageDescription = "Therapeutic massage for ultimate relaxation, stress relief, and wellness.";

export default function MassageTherapy() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold mb-6">Massage Therapy</h1>
            <p className="text-xl sm:text-2xl text-purple-100 max-w-3xl mx-auto">
              Experience deep relaxation and relief with our therapeutic massage treatments.
            </p>
          </div>
        </div>
        <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 w-24 h-2 bg-purple-400 rounded-full"></div>
      </section>

      {/* Service Details */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-80 sm:h-[500px] rounded-xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1000&auto=format&fit=crop"
                alt="Massage Therapy"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="inline-flex items-center bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4 mr-2" />
                Therapeutic Service
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900 mb-6">
                Healing Through Touch
              </h2>
              <p className="text-gray-600 text-lg mb-8">
                Our skilled massage therapists use a variety of techniques to help reduce stress, relieve muscle tension, and promote overall wellness. Each session is tailored to your specific needs and preferences.
              </p>
              
              <div className="space-y-6 mb-10">
                <div className="flex items-start">
                  <div className="flex-shrink-0 bg-purple-100 p-2 rounded-lg">
                    <Activity className="w-6 h-6 text-purple-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-900">Therapeutic Techniques</h3>
                    <p className="text-gray-600 mt-1">Swedish, deep tissue, hot stone, and aromatherapy options</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 bg-purple-100 p-2 rounded-lg">
                    <Heart className="w-6 h-6 text-purple-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-900">Health Benefits</h3>
                    <p className="text-gray-600 mt-1">Reduces stress, improves circulation, and relieves pain</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 bg-purple-100 p-2 rounded-lg">
                    <Clock className="w-6 h-6 text-purple-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-900">Duration</h3>
                    <p className="text-gray-600 mt-1">30, 60, or 90 minute sessions available</p>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-6 text-lg font-semibold rounded-full transition-all duration-300 group"
                  asChild
                >
                  <Link to="/booking?service=massage-therapy" className="group">
                    Book Your Massage
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button 
                  variant="outline" 
                  className="border-purple-600 text-purple-600 hover:bg-purple-50 px-8 py-6 text-lg font-medium rounded-full transition-all duration-300"
                  asChild
                >
                  <Link to="tel:+263716264988">
                    Call Us Now
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900 mb-4">
              Our Massage Services
            </h2>
            <div className="w-20 h-1 bg-purple-500 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Swedish Massage",
                price: "$65/hr",
                description: "A gentle, relaxing massage that promotes overall relaxation and stress relief.",
                duration: "60/90 min"
              },
              {
                title: "Deep Tissue",
                price: "$75/hr",
                description: "Targets deeper layers of muscle to relieve chronic pain and tension.",
                duration: "60/90 min"
              },
              {
                title: "Hot Stone Therapy",
                price: "$85",
                description: "Warm stones are used to relax muscles and improve circulation.",
                duration: "75 min"
              },
              {
                title: "Aromatherapy",
                price: "$70",
                description: "Essential oils enhance the massage experience for deep relaxation.",
                duration: "60 min"
              },
              {
                title: "Sports Massage",
                price: "$80",
                description: "Designed for athletes to prevent and treat injuries and improve performance.",
                duration: "60 min"
              },
              {
                title: "Couples Massage",
                price: "$130",
                description: "Enjoy side-by-side massages in our couple's suite.",
                duration: "60 min"
              }
            ].map((service, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-semibold text-gray-900">{service.title}</h3>
                    <span className="bg-purple-100 text-purple-800 text-sm font-semibold px-3 py-1 rounded-full">
                      {service.price}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock className="w-4 h-4 mr-1" />
                    {service.duration}
                  </div>
                </div>
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
                  <Button 
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white"
                    asChild
                  >
                    <Link to="/booking">
                      Book Now
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900 mb-4">
              Benefits of Massage Therapy
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Regular massage therapy can provide numerous health benefits
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Stress Relief",
                description: "Reduces cortisol levels and promotes relaxation.",
                icon: <Zap className="w-8 h-8 text-purple-600" />
              },
              {
                title: "Pain Management",
                description: "Alleviates chronic pain and muscle tension.",
                icon: <Activity className="w-8 h-8 text-purple-600" />
              },
              {
                title: "Improved Sleep",
                description: "Promotes better sleep quality and duration.",
                icon: <Heart className="w-8 h-8 text-purple-600" />
              },
              {
                title: "Enhanced Immunity",
                description: "Boosts immune system function.",
                icon: <Sparkles className="w-8 h-8 text-purple-600" />
              }
            ].map((benefit, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-display font-bold mb-6">
            Ready to Experience Relief?
          </h2>
          <p className="text-xl text-purple-100 max-w-2xl mx-auto mb-8">
            Book your massage therapy session today and start your journey to better wellness.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button 
              className="bg-white text-purple-600 hover:bg-purple-50 px-8 py-6 text-lg font-semibold rounded-full transition-all duration-300 group"
              asChild
            >
              <Link to="/booking" className="group">
                Book Your Massage
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button 
              variant="outline" 
              className="border-white text-white hover:bg-white/10 px-8 py-6 text-lg font-medium rounded-full transition-all duration-300"
              asChild
            >
              <Link to="tel:+263716264988">
                Call Us: +263 71 626 4988
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
