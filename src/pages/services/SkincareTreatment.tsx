import { Button } from "@/components/ui/button";
import { ArrowRight, Clock, Sparkles, Droplets, Heart, Zap } from "lucide-react";
import { Link } from "react-router-dom";

// You can use React Helmet or a similar library for managing document head in Vite
// For now, we'll just define the title and description as constants
const pageTitle = "Skincare Treatments | Radiant Skin Care";
const pageDescription = "Luxurious facials and treatments for radiant, glowing skin.";

export default function SkincareTreatment() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-amber-600 to-yellow-500 text-white py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold mb-6">Skincare Treatments</h1>
            <p className="text-xl sm:text-2xl text-amber-100 max-w-3xl mx-auto">
              Rejuvenate your skin with our professional facial treatments and skincare solutions.
            </p>
          </div>
        </div>
        <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 w-24 h-2 bg-amber-400 rounded-full"></div>
      </section>

      {/* Service Details */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-80 sm:h-[500px] rounded-xl overflow-hidden shadow-2xl order-last lg:order-first">
              <img
                src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1000&auto=format&fit=crop"
                alt="Skincare Treatments"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="inline-flex items-center bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4 mr-2" />
                Premium Service
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900 mb-6">
                Professional Skin Care
              </h2>
              <p className="text-gray-600 text-lg mb-8">
                Our expert estheticians provide customized facial treatments using high-quality products and advanced techniques to address your specific skin concerns and reveal your most radiant complexion.
              </p>
              
              <div className="space-y-6 mb-10">
                <div className="flex items-start">
                  <div className="flex-shrink-0 bg-amber-100 p-2 rounded-lg">
                    <Droplets className="w-6 h-6 text-amber-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-900">Hydration & Nourishment</h3>
                    <p className="text-gray-600 mt-1">Replenish and hydrate your skin with our premium products</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 bg-amber-100 p-2 rounded-lg">
                    <Zap className="w-6 h-6 text-amber-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-900">Targeted Solutions</h3>
                    <p className="text-gray-600 mt-1">Customized treatments for acne, aging, and other skin concerns</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 bg-amber-100 p-2 rounded-lg">
                    <Clock className="w-6 h-6 text-amber-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-900">Duration</h3>
                    <p className="text-gray-600 mt-1">60-90 minutes depending on treatment</p>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-6 text-lg font-semibold rounded-full transition-all duration-300 group"
                  asChild
                >
                  <Link to="/booking?service=skincare-treatment" className="group">
                    Book Your Treatment
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button 
                  variant="outline" 
                  className="border-amber-600 text-amber-600 hover:bg-amber-50 px-8 py-6 text-lg font-medium rounded-full transition-all duration-300"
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
              Our Skincare Services
            </h2>
            <div className="w-20 h-1 bg-amber-500 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Signature Facial",
                price: "$75",
                description: "A deeply hydrating treatment that cleanses, exfoliates, and nourishes the skin.",
                duration: "60 min"
              },
              {
                title: "Anti-Aging Treatment",
                price: "$95",
                description: "Targets fine lines and wrinkles with powerful anti-aging ingredients.",
                duration: "75 min"
              },
              {
                title: "Acne Clear Facial",
                price: "$85",
                description: "Deep cleansing treatment for acne-prone skin to clear breakouts and prevent future ones.",
                duration: "60 min"
              },
              {
                title: "Brightening Treatment",
                price: "$90",
                description: "Reduces hyperpigmentation and evens out skin tone for a radiant glow.",
                duration: "75 min"
              },
              {
                title: "Microdermabrasion",
                price: "$110",
                description: "Advanced exfoliation that removes dead skin cells and promotes cell renewal.",
                duration: "60 min"
              },
              {
                title: "Bridal Glow Package",
                price: "$250",
                description: "Pre-wedding skincare package including multiple treatments and a consultation.",
                duration: "3 sessions"
              }
            ].map((service, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-semibold text-gray-900">{service.title}</h3>
                    <span className="bg-amber-100 text-amber-800 text-sm font-semibold px-3 py-1 rounded-full">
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
                    className="w-full bg-amber-600 hover:bg-amber-700 text-white"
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

      {/* Skincare Tips */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900 mb-4">
              Skincare Tips & Advice
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Expert recommendations for maintaining healthy, glowing skin
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Daily Routine",
                tips: [
                  "Cleanse twice daily with a gentle cleanser",
                  "Always apply SPF 30+ in the morning",
                  "Moisturize morning and night",
                  "Remove makeup before bed"
                ]
              },
              {
                title: "Professional Care",
                tips: [
                  "Get a facial every 4-6 weeks",
                  "Consult with an esthetician for personalized advice",
                  "Consider seasonal skincare adjustments",
                  "Don't pick at blemishes"
                ]
              },
              {
                title: "Lifestyle Factors",
                tips: [
                  "Drink plenty of water daily",
                  "Eat a balanced diet rich in antioxidants",
                  "Get 7-9 hours of sleep",
                  "Manage stress through relaxation techniques"
                ]
              }
            ].map((tip, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{tip.title}</h3>
                <ul className="space-y-3">
                  {tip.tips.map((item, i) => (
                    <li key={i} className="flex items-start">
                      <span className="text-amber-500 mr-2">•</span>
                      <span className="text-gray-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-amber-600 to-yellow-500 text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-display font-bold mb-6">
            Ready for Radiant Skin?
          </h2>
          <p className="text-xl text-amber-100 max-w-2xl mx-auto mb-8">
            Book your skincare consultation today and discover your path to healthier, glowing skin.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button 
              className="bg-white text-amber-600 hover:bg-amber-50 px-8 py-6 text-lg font-semibold rounded-full transition-all duration-300 group"
              asChild
            >
              <Link to="/booking" className="group">
                Book Your Treatment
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
