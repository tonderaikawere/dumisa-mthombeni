import { Button } from "@/components/ui/button";
import { ArrowRight, Brush, Heart, Clock, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

// You can use React Helmet or a similar library for managing document head in Vite
// For now, we'll just define the title and description as constants
const pageTitle = "Makeup Services | Beauty & Glamour";
const pageDescription = "Professional makeup for any occasion, from natural beauty to glamorous transformations.";

export default function MakeupServices() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-rose-600 to-pink-600 text-white py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold mb-6">Makeup Services</h1>
            <p className="text-xl sm:text-2xl text-pink-100 max-w-3xl mx-auto">
              Enhance your natural beauty with our professional makeup artistry for any occasion.
            </p>
          </div>
        </div>
        <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 w-24 h-2 bg-pink-400 rounded-full"></div>
      </section>

      {/* Service Details */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-80 sm:h-[500px] rounded-xl overflow-hidden shadow-2xl order-last lg:order-first">
              <img
                src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1000&auto=format&fit=crop"
                alt="Makeup Services"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="inline-flex items-center bg-rose-100 text-rose-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4 mr-2" />
                Premium Service
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900 mb-6">
                Professional Makeup Artistry
              </h2>
              <p className="text-gray-600 text-lg mb-8">
                Our professional makeup artists bring out your best features with high-quality products and expert techniques. Whether you're preparing for a special event, wedding, or just want to look your best, we've got you covered.
              </p>
              
              <div className="space-y-6 mb-10">
                <div className="flex items-start">
                  <div className="flex-shrink-0 bg-rose-100 p-2 rounded-lg">
                    <Brush className="w-6 h-6 text-rose-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-900">Custom Looks</h3>
                    <p className="text-gray-600 mt-1">From natural beauty to full glam, we create your perfect look</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 bg-rose-100 p-2 rounded-lg">
                    <Heart className="w-6 h-6 text-rose-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-900">Premium Products</h3>
                    <p className="text-gray-600 mt-1">We use only high-quality, professional makeup brands</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 bg-rose-100 p-2 rounded-lg">
                    <Clock className="w-6 h-6 text-rose-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-900">Duration</h3>
                    <p className="text-gray-600 mt-1">45-90 minutes depending on service</p>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  className="bg-rose-600 hover:bg-rose-700 text-white px-8 py-6 text-lg font-semibold rounded-full transition-all duration-300 group"
                  asChild
                >
                  <Link to="/booking?service=makeup-services" className="group">
                    Book Your Session
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button 
                  variant="outline" 
                  className="border-rose-600 text-rose-600 hover:bg-rose-50 px-8 py-6 text-lg font-medium rounded-full transition-all duration-300"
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
              Our Makeup Services
            </h2>
            <div className="w-20 h-1 bg-rose-500 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Natural Makeup",
                price: "$45",
                description: "Enhance your natural features with a light, fresh makeup look.",
                duration: "45 min"
              },
              {
                title: "Glam Makeup",
                price: "$65",
                description: "Full coverage, dramatic look perfect for photos and special events.",
                duration: "75 min"
              },
              {
                title: "Bridal Makeup",
                price: "From $85",
                description: "Timeless bridal look with trial session included.",
                duration: "90 min"
              },
              {
                title: "Special Occasion",
                price: "From $55",
                description: "Perfect makeup for parties, proms, and other special events.",
                duration: "60 min"
              },
              {
                title: "Makeup Lesson",
                price: "$75",
                description: "Learn professional makeup techniques from our experts.",
                duration: "90 min"
              },
              {
                title: "Touch-Up Service",
                price: "$25",
                description: "Quick refresh for your makeup during the day.",
                duration: "20 min"
              }
            ].map((service, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-semibold text-gray-900">{service.title}</h3>
                    <span className="bg-rose-100 text-rose-800 text-sm font-semibold px-3 py-1 rounded-full">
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
                    className="w-full bg-rose-600 hover:bg-rose-700 text-white"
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

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-rose-600 to-pink-600 text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-display font-bold mb-6">
            Ready to Look Your Best?
          </h2>
          <p className="text-xl text-pink-100 max-w-2xl mx-auto mb-8">
            Book your makeup session today and let our artists enhance your natural beauty.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button 
              className="bg-white text-rose-600 hover:bg-rose-50 px-8 py-6 text-lg font-semibold rounded-full transition-all duration-300 group"
              asChild
            >
              <Link to="/booking" className="group">
                Book Your Session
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
